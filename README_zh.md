# MpBoard

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](./LICENSE)

MpBoard 是一个微信公众号真实数据看板，用于多公众号运营、文章表现追踪、增长监控和 AI 内容分析。

英文文档：[README.md](./README.md)

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- PostgreSQL
- Prisma 7
- Better Auth 邮箱密码注册登录

## 安装依赖

需要 Node.js 22.18+（或 24+）、npm 和 PostgreSQL 数据库。

按 `package-lock.json` 锁定的版本安装依赖：

```bash
npm ci
```

## 环境变量

从 `.env.example` 创建 `.env`：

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

`DATABASE_URL` 必须指向真实 PostgreSQL 数据库。
正式上线时，`BETTER_AUTH_SECRET` 必须使用强随机值，例如：

```bash
openssl rand -base64 32
```

如果前端需要显式指定认证地址，可额外设置：

```bash
NEXT_PUBLIC_BETTER_AUTH_URL="https://your-domain.com"
```

邮箱验证码通过 SMTP 发送。开发环境未配置 SMTP 时，验证码会打印到服务端控制台；生产环境必须配置 `SMTP_HOST`、`SMTP_PORT`、`SMTP_USER`、`SMTP_PASS` 和 `SMTP_FROM`。

## 数据库初始化

生成 Prisma Client：

```bash
npx prisma generate
```

创建或更新数据库表：

```bash
npx prisma migrate dev --name init
```

## 本地开发

启动开发服务：

```bash
npm run dev
```

访问：

```text
http://localhost:3000
```

## 页面

- `/`：产品落地页
- `/dashboard`：数据总览
- `/growth`：增长追踪
- `/ai`：AI 分析
- `/articles`：文章库
- `/admin`：系统管理，管理员可管理用户
- `/login`：邮箱密码登录/注册

除 `/`、`/login` 和 `/api/auth/*` 外，看板页面都需要登录后访问。未登录用户会被重定向到 `/login`。

## 创建账号

根目录提供账号创建脚本。运行前需要先启动站点，让脚本可以调用 `/api/auth/sign-up/email`。

macOS / Linux：

```bash
./create-account.sh --email admin@example.com --password "ChangeMe123!" --role admin --name "管理员"
./create-account.sh --email user@example.com --password "ChangeMe123!" --role user --name "普通用户"
```

Windows PowerShell：

```powershell
.\create-account.ps1 -Email admin@example.com -Password "ChangeMe123!" -Role admin -Name "管理员"
.\create-account.ps1 -Email user@example.com -Password "ChangeMe123!" -Role user -Name "普通用户"
```

角色说明：

- 默认普通用户角色由 `AUTH_DEFAULT_ROLE` 控制
- 管理员角色列表由 `AUTH_ADMIN_ROLES` 控制，多个角色用英文逗号分隔
- Bash 脚本依赖 `curl`、`psql`、`.env` 中的 `DATABASE_URL` 和运行中的站点
- PowerShell 脚本依赖 `psql`、`.env` 中的 `DATABASE_URL` 和运行中的站点

## 数据模型

核心数据结构：

- `User`：系统用户
- `WechatAccount`：微信公众号
- `AccountMembership`：用户和公众号权限关系
- `Article`：文章元信息
- `ArticleMetricSnapshot`：文章指标快照
- `DailyBaseline`：每日增长基准
- `AiAnalysis`：AI 分析结果
- `ImportJob`：导入或采集任务
- `Tag` / `ArticleTag`：文章标签

## 微信公众号数据读取

优先使用微信官方接口。

基本流程：

1. 在微信公众平台获取 `AppID` 和 `AppSecret`。
2. 使用 `AppID + AppSecret` 获取 `access_token`。
3. 调用官方 `/datacube/...` 数据统计接口。
4. 将文章元信息写入 `Article`。
5. 将指标数据写入 `ArticleMetricSnapshot`。
6. 定时写入 `DailyBaseline`，用于增长追踪。

常用官方接口：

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

部分指标可能受公众号类型、认证状态和接口权限限制。官方接口无法获取的字段，后续通过微信公众平台后台导出的 CSV/Excel 导入补齐。

## 校验

运行：

```bash
npm run lint
npm run build
```

## 参与贡献

欢迎参与！提交 Issue 或 PR 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)、[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) 和 [SECURITY.md](SECURITY.md)。安全漏洞请勿公开提交，按 [SECURITY.md](SECURITY.md) 私下报告。

## 许可证

本项目采用 [MIT + No Capture License（MITNC-1.1）](LICENSE)。这是一个 **source-available** 许可，不是 OSI 认可的开源许可证：除许可证定义的 Excluded Party 外，任何人可获得与 MIT 类似的广泛权利。说明见 [LICENSING.md](LICENSING.md)，第三方组件见 [NOTICE.md](NOTICE.md)；如与摘要不一致，以 [LICENSE](LICENSE) 原文为准。

## 联系我们

- GitHub Issues：<https://github.com/sihuangtech/sk-mpboard/issues>
- GitHub Discussions：<https://github.com/sihuangtech/sk-mpboard/discussions>
- 组织主页：<https://github.com/sihuangtech>

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=sihuangtech/sk-mpboard&type=Date)](https://www.star-history.com/#sihuangtech/sk-mpboard&Date)
