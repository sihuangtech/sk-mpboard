# 贡献指南 / Contributing

> **English summary.** Contributions are welcome in Chinese or English. Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and [SECURITY.md](SECURITY.md) first. Use Node.js 22.18+ (or 24+) and npm; install dependencies with `npm ci`, prepare `.env`, run `npx prisma generate` and `npx prisma migrate dev --name init`, then `npm run dev`. Before submitting, run `npm run lint` and `npm run build`. Never commit secrets or real account data. By submitting a pull request, you agree that your contribution is licensed under MITNC-1.1.

感谢你愿意改进 MpBoard！Issue 和 PR 用中文或英文都可以。

参与本项目即表示你同意遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。安全漏洞请不要公开提交，按 [SECURITY.md](SECURITY.md) 私下报告。

## 开始之前

- 先搜索已有 Issue，避免重复；
- 大改动、数据库结构变化或接口变更，请先开 Issue 说明场景和方案；
- 一个 PR 尽量只做一件事，描述中说明改了什么、为什么，以及实际做过的验证。

## 开发环境

需要 Node.js 22.18+（或 24+）、npm 和可用的 PostgreSQL 数据库。项目基于 Next.js 16、React 19、TypeScript、Prisma 7。

```bash
npm ci
cp .env.example .env
```

在 `.env` 中填写 `DATABASE_URL`、`BETTER_AUTH_SECRET` 等变量，然后：

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

打开 <http://localhost:3000>。环境变量和账号脚本的说明见 [README_zh.md](README_zh.md) 或 [README.md](README.md)。

## 提交前检查

```bash
npm run lint
npm run build
```

- 不要提交 `.env`、数据库文件、真实公众号数据、访问令牌或任何密钥；
- 不要提交 `.next/`、`node_modules/`、`src/generated/prisma/` 等生成物；
- 如果改了依赖，请把 `package.json` 和 `package-lock.json` 一起提交；
- 如果改了数据库结构，请新增 Prisma migration，并说明迁移影响；
- 如果改了界面，请附截图或说明实际验证过的页面和流程；未验证的内容请明确写明。

## 提交与 PR

- 提交信息建议使用 `feat:`、`fix:`、`docs:`、`refactor:`、`test:`、`chore:` 等前缀；
- 说明测试环境（Node/npm 版本、数据库版本、是否连接真实微信数据等）；
- 请勿在 PR 中附带真实用户信息、真实 SMTP 凭据或生产环境配置。

## 许可

- 本项目按 [MITNC-1.1](LICENSE) 发布；提交 PR 即表示你同意按该许可授权你的贡献；
- 仅提交你有权提交的原创内容，或已保留原声明的第三方代码；不要引入许可不兼容的代码或素材；
- 新增依赖请说明用途，并确认其许可证与本项目兼容；第三方许可见 [NOTICE.md](NOTICE.md)；
- 详细说明见 [LICENSING.md](LICENSING.md)。
