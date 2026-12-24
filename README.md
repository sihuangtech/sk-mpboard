# MpBoard

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](./LICENSE)

MpBoard is a real-data dashboard for WeChat Official Account analytics. It is designed for multi-account operations, article performance tracking, growth monitoring, and AI-assisted content analysis.

Chinese documentation: [README_zh.md](./README_zh.md)

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- PostgreSQL
- Prisma 7
- Better Auth email/password sign-up and login

## Installation

Requires Node.js 22.18+ (or 24+), npm, and a PostgreSQL database.

Install the exact dependency versions recorded in `package-lock.json`:

```bash
npm ci
```

## Environment

Create `.env` from `.env.example`:

```bash
DATABASE_URL="postgresql://mpboard:mpboard@localhost:5432/mpboard"
BETTER_AUTH_SECRET="replace-with-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
AUTH_DEFAULT_ROLE="user"
AUTH_ADMIN_ROLES="admin"
AUTH_REQUIRE_EMAIL_VERIFICATION="true"
AUTH_SEND_VERIFICATION_ON_SIGN_UP="true"
AUTH_SESSION_EXPIRES_IN_SECONDS="604800"
AUTH_SESSION_UPDATE_AGE_SECONDS="86400"
AUTH_SESSION_COOKIE_CACHE_MAX_AGE_SECONDS="300"
AUTH_OTP_LENGTH="6"
AUTH_OTP_EXPIRES_IN_SECONDS="300"
AUTH_OTP_STORE="hashed"
SMTP_HOST=""
SMTP_PORT="587"
SMTP_USER=""
SMTP_PASS=""
SMTP_FROM="MpBoard <no-reply@example.com>"
OPENAI_API_KEY=""
```

`DATABASE_URL` must point to a real PostgreSQL database.
For production, `BETTER_AUTH_SECRET` must be a strong random value, for example:

```bash
openssl rand -base64 32
```

If the browser client needs an explicit auth URL, also set:

```bash
NEXT_PUBLIC_BETTER_AUTH_URL="https://your-domain.com"
```

Email verification codes are sent through SMTP. In development, missing SMTP settings print the code to the server console. In production, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`.

## Database Setup

Generate Prisma Client:

```bash
npx prisma generate
```

Create or update database tables:

```bash
npx prisma migrate dev --name init
```

## Development

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Pages

- `/` - product landing page
- `/dashboard` - overview dashboard
- `/growth` - growth tracking
- `/ai` - AI analysis
- `/articles` - article database
- `/admin` - user and system administration for admins
- `/login` - email/password login and sign-up

Dashboard pages require an authenticated session. Anonymous users are redirected to `/login`.

## Create Accounts

Use the root-level account creation scripts. Start the app first so the script can call `/api/auth/sign-up/email`.

macOS / Linux:

```bash
./create-account.sh --email admin@example.com --password "ChangeMe123!" --role admin --name "Admin"
./create-account.sh --email user@example.com --password "ChangeMe123!" --role user --name "User"
```

Windows PowerShell:

```powershell
.\create-account.ps1 -Email admin@example.com -Password "ChangeMe123!" -Role admin -Name "Admin"
.\create-account.ps1 -Email user@example.com -Password "ChangeMe123!" -Role user -Name "User"
```

Roles:

- The default user role is controlled by `AUTH_DEFAULT_ROLE`
- Admin roles are controlled by `AUTH_ADMIN_ROLES`, separated by commas
- The Bash script requires `curl`, `psql`, `DATABASE_URL` in `.env`, and a running app server
- The PowerShell script requires `psql`, `DATABASE_URL` in `.env`, and a running app server

## Data Model

Core data structures:

- `User` - system user
- `WechatAccount` - WeChat Official Account
- `AccountMembership` - user-account permission relation
- `Article` - article metadata
- `ArticleMetricSnapshot` - collected metric snapshot
- `DailyBaseline` - daily growth baseline
- `AiAnalysis` - generated AI analysis result
- `ImportJob` - import or collection job
- `Tag` / `ArticleTag` - article tagging

## WeChat Official Account Data Collection

Preferred data source: official WeChat API.

High-level flow:

1. Get `AppID` and `AppSecret` from the WeChat Official Account platform.
2. Use them to obtain `access_token`.
3. Call official Data Cube endpoints under `/datacube/...`.
4. Persist returned article data into `Article`.
5. Persist metric values into `ArticleMetricSnapshot`.
6. Create `DailyBaseline` on a schedule for growth tracking.

Useful official endpoints include:

- `/datacube/getarticlesummary`
- `/datacube/getarticletotal`
- `/datacube/getuserread`
- `/datacube/getuserreadhour`
- `/datacube/getusershare`
- `/datacube/getusersharehour`
- `/datacube/getarticleread`
- `/datacube/getarticleshare`
- `/datacube/getbizsummary`
- `/datacube/getarticletotaldetail`

Some metrics may not be available from official API permissions. For missing fields, support should be added through CSV/Excel imports exported from the WeChat Official Account backend.

## Verification

Run:

```bash
npm run lint
npm run build
```

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SECURITY.md](SECURITY.md) before opening an issue or pull request. For security issues, do not open a public issue; follow [SECURITY.md](SECURITY.md).

## License

This project is licensed under the [MIT + No Capture License (MITNC-1.1)](LICENSE), a **source-available** license — not an OSI-approved open-source license. It grants MIT-style rights to everyone except the Excluded Parties defined in the license. See [LICENSING.md](LICENSING.md) for a plain-language summary and [NOTICE.md](NOTICE.md) for third-party components; the [LICENSE](LICENSE) text controls.

## Contact

- GitHub Issues: <https://github.com/sihuangtech/sk-mpboard/issues>
- GitHub Discussions: <https://github.com/sihuangtech/sk-mpboard/discussions>
- Organization: <https://github.com/sihuangtech>

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=sihuangtech/sk-mpboard&type=Date)](https://www.star-history.com/#sihuangtech/sk-mpboard&Date)
