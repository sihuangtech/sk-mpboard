# MpBoard

微信公众号数据看板。当前版本是正式数据模式，不包含 mock 数据，不会在页面中展示示例公众号或示例文章。

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- PostgreSQL
- Prisma 7

## 启动

先准备 PostgreSQL，并设置 `.env`：

```bash
DATABASE_URL="postgresql://mpboard:mpboard@localhost:5432/mpboard?schema=public"
BETTER_AUTH_SECRET="replace-with-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
OPENAI_API_KEY=""
```

生成 Prisma Client：

```bash
npx prisma generate
```

开发启动：

```bash
npm run dev
```

访问：

```text
http://localhost:3000
```

## 数据来源

系统页面只读取 PostgreSQL 中的真实数据：

- `WechatAccount`：公众号
- `Article`：文章
- `ArticleMetricSnapshot`：文章指标快照
- `DailyBaseline`：每日基准
- `AiAnalysis`：AI 分析结果
- `ImportJob`：导入或采集任务

没有数据库数据时，页面会显示空状态或数据库连接错误，不会回退到 mock。

## 微信公众号数据读取方案

优先使用微信官方接口：

1. 在微信公众平台拿到公众号 `AppID` 和 `AppSecret`。
2. 用 `AppID + AppSecret` 获取 `access_token`。
3. 调用数据统计接口读取图文数据，例如图文群发每日数据、图文统计分时数据、图文分享转发数据。
4. 将返回结果写入 `Article` 和 `ArticleMetricSnapshot`。
5. 每日固定时间写入 `DailyBaseline`，用于增长追踪。

官方接口拿不到或权限不足的数据，后续再支持从微信公众平台后台导出的 CSV/Excel 导入。

## 已有页面

- `/`：数据总览
- `/growth`：增长追踪
- `/ai`：AI 分析
- `/articles`：文章库
- `/login`：登录页占位

## 校验

```bash
npm run lint
npm run build
```
