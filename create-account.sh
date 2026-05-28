#!/usr/bin/env bash
set -euo pipefail

EMAIL=""
PASSWORD=""
NAME=""
ROLE="${AUTH_DEFAULT_ROLE:-user}"
VERIFIED="true"
AUTH_URL="${BETTER_AUTH_URL:-http://localhost:3000}"

usage() {
  cat <<'USAGE'
Usage:
  ./create-account.sh --email admin@example.com --password "ChangeMe123!" --role admin --name "Admin"
  ./create-account.sh --email user@example.com --password "ChangeMe123!" --role user

Options:
  --email       Required. Account email.
  --password    Required. At least 8 characters.
  --role        Optional. Defaults to AUTH_DEFAULT_ROLE or "user".
  --name        Optional. Defaults to email prefix.
  --verified    Optional. true or false. Defaults to true.
  --auth-url    Optional. Defaults to BETTER_AUTH_URL or http://localhost:3000.

Requirements:
  - A running MpBoard server, reachable at --auth-url.
  - DATABASE_URL in .env so the script can update role and verification state.
  - psql installed locally.
USAGE
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --email)
      EMAIL="${2:-}"
      shift 2
      ;;
    --password)
      PASSWORD="${2:-}"
      shift 2
      ;;
    --role)
      ROLE="${2:-}"
      shift 2
      ;;
    --name)
      NAME="${2:-}"
      shift 2
      ;;
    --verified)
      VERIFIED="${2:-}"
      shift 2
      ;;
    --auth-url)
      AUTH_URL="${2:-}"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage
      exit 1
      ;;
  esac
done

if [[ -f ".env" ]]; then
  set -a
  # shellcheck disable=SC1091
  source ".env"
  set +a
fi

AUTH_URL="${AUTH_URL:-${BETTER_AUTH_URL:-http://localhost:3000}}"
ROLE="${ROLE:-${AUTH_DEFAULT_ROLE:-user}}"

ADMIN_ROLES_CSV=",${AUTH_ADMIN_ROLES:-admin},"
DEFAULT_ROLE="${AUTH_DEFAULT_ROLE:-user}"
if [[ "${ROLE}" != "${DEFAULT_ROLE}" && "${ADMIN_ROLES_CSV}" != *",${ROLE},"* ]]; then
  echo "Invalid role '${ROLE}'. Use AUTH_DEFAULT_ROLE='${DEFAULT_ROLE}' or one of AUTH_ADMIN_ROLES='${AUTH_ADMIN_ROLES:-admin}'." >&2
  exit 1
fi

if [[ -z "${EMAIL}" || -z "${PASSWORD}" ]]; then
  usage
  exit 1
fi

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "DATABASE_URL is required in .env or the environment." >&2
  exit 1
fi

if ! command -v psql >/dev/null 2>&1; then
  echo "psql is required but was not found." >&2
  exit 1
fi

if ! command -v curl >/dev/null 2>&1; then
  echo "curl is required but was not found." >&2
  exit 1
fi

PSQL_DATABASE_URL="${DATABASE_URL}"
PSQL_SCHEMA=""
if [[ "${PSQL_DATABASE_URL}" == *"schema="* ]]; then
  PSQL_SCHEMA="$(
    node -e 'const url = new URL(process.argv[1]); const schema = url.searchParams.get("schema") || ""; url.searchParams.delete("schema"); process.stdout.write(`${url.toString()}\n${schema}`);' "${DATABASE_URL}"
  )"
  PSQL_DATABASE_URL="${PSQL_SCHEMA%%$'\n'*}"
  PSQL_SCHEMA="${PSQL_SCHEMA#*$'\n'}"
fi

if [[ -z "${NAME}" ]]; then
  NAME="${EMAIL%@*}"
fi

json_escape() {
  local value="$1"
  value="${value//\\/\\\\}"
  value="${value//\"/\\\"}"
  value="${value//$'\n'/\\n}"
  printf '%s' "$value"
}

EMAIL_JSON="$(json_escape "${EMAIL}")"
PASSWORD_JSON="$(json_escape "${PASSWORD}")"
NAME_JSON="$(json_escape "${NAME}")"

HTTP_STATUS="$(curl -sS -o /tmp/mpboard-create-account-response.json -w "%{http_code}" \
  -X POST "${AUTH_URL%/}/api/auth/sign-up/email" \
  -H "content-type: application/json" \
  --data "{\"email\":\"${EMAIL_JSON}\",\"password\":\"${PASSWORD_JSON}\",\"name\":\"${NAME_JSON}\"}")"

if [[ "${HTTP_STATUS}" != "200" && "${HTTP_STATUS}" != "201" && "${HTTP_STATUS}" != "422" ]]; then
  echo "Account API request failed with HTTP ${HTTP_STATUS}:" >&2
  cat /tmp/mpboard-create-account-response.json >&2
  exit 1
fi

if [[ "${HTTP_STATUS}" == "422" ]]; then
  echo "Account may already exist, updating role and verification state..."
else
  echo "Account created through auth API."
fi

update_user_sql() {
  psql "${PSQL_DATABASE_URL}" \
    -v ON_ERROR_STOP=1 \
    -v email="${EMAIL}" \
    -v role="${ROLE}" \
    -v verified="${VERIFIED}" \
    -v name="${NAME}" <<'SQL'
UPDATE "User"
SET
  "name" = :'name',
  "role" = :'role',
  "emailVerified" = (:'verified' = 'true'),
  "banned" = false,
  "banReason" = NULL,
  "banExpires" = NULL,
  "updatedAt" = NOW()
WHERE "email" = :'email';
SQL
}

if [[ -n "${PSQL_SCHEMA}" ]]; then
  PGOPTIONS="--search_path=${PSQL_SCHEMA}" update_user_sql
else
  update_user_sql
fi

echo "Ready: ${EMAIL} (${ROLE})"
