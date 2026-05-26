# MpBoard

MpBoard is a real-data dashboard for WeChat Official Account analytics. It is designed for multi-account operations, article performance tracking, growth monitoring, and AI-assisted content analysis.

Chinese documentation: [README_zh.md](./README_zh.md)

## Current Status

This project runs in real-data mode only.

- No mock accounts
- No mock articles
- No mock metrics
- Empty database state is shown as an empty state in the UI
- Database connection failures are shown explicitly

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- PostgreSQL
- Prisma 7
- Better Auth email/password sign-up and login

## Environment

Create `.env` from `.env.example`:

```bash
DATABASE_URL="postgresql://mpboard:mpboard@localhost:5432/mpboard?schema=public"
BETTER_AUTH_SECRET="replace-with-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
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

- `/` - overview dashboard
- `/growth` - growth tracking
- `/ai` - AI analysis
- `/articles` - article database
- `/login` - email/password login and sign-up

Dashboard pages require an authenticated session. Anonymous users are redirected to `/login`.

## Data Model

The dashboard reads only from PostgreSQL:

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

## Contact

- GitHub Issues: <https://github.com/sihuangtech/sk-mpboard/issues>
- GitHub Discussions: <https://github.com/sihuangtech/sk-mpboard/discussions>
- Organization: <https://github.com/sihuangtech>

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=sihuangtech/sk-mpboard&type=Date)](https://www.star-history.com/#sihuangtech/sk-mpboard&Date)
