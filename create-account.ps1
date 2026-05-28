param(
  [Parameter(Mandatory = $true)]
  [string]$Email,

  [Parameter(Mandatory = $true)]
  [string]$Password,

  [string]$Role,
  [string]$Name,
  [string]$Verified = "true",
  [string]$AuthUrl
)

$ErrorActionPreference = "Stop"

function Import-DotEnv {
  param([string]$Path)

  if (-not (Test-Path $Path)) {
    return
  }

  Get-Content $Path | ForEach-Object {
    $line = $_.Trim()
    if (-not $line -or $line.StartsWith("#") -or -not $line.Contains("=")) {
      return
    }

    $parts = $line.Split("=", 2)
    $key = $parts[0].Trim()
    $value = $parts[1].Trim()

    if (($value.StartsWith('"') -and $value.EndsWith('"')) -or ($value.StartsWith("'") -and $value.EndsWith("'"))) {
      $value = $value.Substring(1, $value.Length - 2)
    }

    [Environment]::SetEnvironmentVariable($key, $value, "Process")
  }
}

function Assert-Command {
  param([string]$Command)

  if (-not (Get-Command $Command -ErrorAction SilentlyContinue)) {
    throw "$Command is required but was not found."
  }
}

Import-DotEnv ".env"

if (-not $AuthUrl) {
  $AuthUrl = if ($env:BETTER_AUTH_URL) { $env:BETTER_AUTH_URL } else { "http://localhost:3000" }
}

if (-not $Role) {
  $Role = if ($env:AUTH_DEFAULT_ROLE) { $env:AUTH_DEFAULT_ROLE } else { "user" }
}

if (-not $Name) {
  $Name = $Email.Split("@")[0]
}

if (-not $env:DATABASE_URL) {
  throw "DATABASE_URL is required in .env or the environment."
}

Assert-Command "psql"

$defaultRole = if ($env:AUTH_DEFAULT_ROLE) { $env:AUTH_DEFAULT_ROLE } else { "user" }
$adminRoles = if ($env:AUTH_ADMIN_ROLES) { $env:AUTH_ADMIN_ROLES } else { "admin" }
$allowedRoles = @($defaultRole) + ($adminRoles.Split(",") | ForEach-Object { $_.Trim() } | Where-Object { $_ })

if ($allowedRoles -notcontains $Role) {
  throw "Invalid role '$Role'. Use AUTH_DEFAULT_ROLE='$defaultRole' or one of AUTH_ADMIN_ROLES='$adminRoles'."
}

$payload = @{
  email = $Email
  password = $Password
  name = $Name
} | ConvertTo-Json -Compress

$responsePath = Join-Path $env:TEMP "mpboard-create-account-response.json"

try {
  $response = Invoke-WebRequest `
    -Uri "$($AuthUrl.TrimEnd('/'))/api/auth/sign-up/email" `
    -Method Post `
    -ContentType "application/json" `
    -Body $payload `
    -OutFile $responsePath `
    -PassThru
  $statusCode = [int]$response.StatusCode
} catch {
  $statusCode = [int]$_.Exception.Response.StatusCode
  if ($statusCode -ne 422) {
    Write-Error "Account API request failed with HTTP $statusCode. Response saved to $responsePath."
    throw
  }
}

if ($statusCode -eq 422) {
  Write-Host "Account may already exist, updating role and verification state..."
} elseif ($statusCode -eq 200 -or $statusCode -eq 201) {
  Write-Host "Account created through auth API."
} else {
  throw "Account API request failed with HTTP $statusCode. Response saved to $responsePath."
}

$databaseUrl = $env:DATABASE_URL
$schema = ""

if ($databaseUrl -match "schema=") {
  $uri = [System.UriBuilder]::new($databaseUrl)
  $query = [System.Web.HttpUtility]::ParseQueryString($uri.Query)
  $schema = $query.Get("schema")
  $query.Remove("schema")
  $uri.Query = $query.ToString()
  $databaseUrl = $uri.Uri.AbsoluteUri
}

$sql = @'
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
'@

$oldPgOptions = $env:PGOPTIONS
try {
  if ($schema) {
    $env:PGOPTIONS = "--search_path=$schema"
  }

  $sql | psql $databaseUrl `
    -v "ON_ERROR_STOP=1" `
    -v "email=$Email" `
    -v "role=$Role" `
    -v "verified=$Verified" `
    -v "name=$Name"
} finally {
  $env:PGOPTIONS = $oldPgOptions
}

Write-Host "Ready: $Email ($Role)"
