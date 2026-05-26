# MpBoard

MpBoard 是一个微信公众号真实数据看板，用于多公众号运营、文章表现追踪、增长监控和 AI 内容分析。

英文文档：[README.md](./README.md)

## 当前状态

项目只运行正式数据模式。

- 不内置 mock 公众号
- 不内置 mock 文章
- 不内置 mock 指标
- 数据库为空时，页面显示空状态
- 数据库连接失败时，页面明确显示错误

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- PostgreSQL
- Prisma 7
- Better Auth 邮箱密码注册登录

## 环境变量

从 `.env.example` 创建 `.env`：

```bash
DATABASE_URL="postgresql://mpboard:mpboard@localhost:5432/mpboard?schema=public"
BETTER_AUTH_SECRET="replace-with-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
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

- `/`：数据总览
- `/growth`：增长追踪
- `/ai`：AI 分析
- `/articles`：文章库
- `/login`：邮箱密码登录/注册

除 `/login` 和 `/api/auth/*` 外，看板页面都需要登录后访问。未登录用户会被重定向到 `/login`。

## 数据模型

看板只读取 PostgreSQL 中的真实数据：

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

## 联系我们

- GitHub Issues：<https://github.com/sihuangtech/sk-mpboard/issues>
- GitHub Discussions：<https://github.com/sihuangtech/sk-mpboard/discussions>
- 组织主页：<https://github.com/sihuangtech>

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=sihuangtech/sk-mpboard&type=Date)](https://www.star-history.com/#sihuangtech/sk-mpboard&Date)
