# 更新日志 / Changelog

本文件记录 MpBoard 的重要变更，格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。

版本号遵循[语义化版本](https://semver.org/lang/zh-CN/)。`0.1.0` 和 `0.1.1` 是根据提交历史补记的版本，当时没有单独发布。

## 0.2.0 - 2026-12-25

### 安全

- 升级 `next`（16.2.6 → 16.5.3）和 `nodemailer`（8.0.9 → 11.1.0），修复 40 个 Dependabot 告警，其中 5 个为 critical
- 升级 `better-auth`（1.6.11 → 1.7.32），修复旧版本中的已知漏洞
- 通过 `overrides` 将间接依赖 `effect` 和 `mysql2` 升级到已修复的版本

### 新增

- 采用 [MITNC-1.1](LICENSE) 许可，并添加许可说明和第三方组件声明
- 添加贡献指南、行为准则、安全政策，以及 Issue 和 PR 模板
- 中英文 README 增加安装依赖的说明

### 变更

- **Node.js 最低版本要求提高到 22.18（或 24+）**
- 将 `package-lock.json` 纳入版本管理，推荐使用 `npm ci` 安装依赖
- 更新其余依赖；`prisma` 保持 7.x，`typescript` 保持 6.x
- npm 包名由 `mpboard` 改为 `sk-mpboard`

## 0.1.1 - 2026-05-28

### 新增

- 添加 Windows PowerShell 账号创建脚本 `create-account.ps1`
- 添加 Google Analytics 和 Microsoft Clarity 的依赖与环境变量，页面中尚未接入

### 变更

- 落地页根据登录状态显示“进入工作台”或“登录”，并精简顶部导航
- 升级 React（19.2.4 → 19.2.6）、ESLint 10 和 TypeScript 6

### 修复

- `create-account.sh` 支持带 `schema` 参数的 `DATABASE_URL`，并在 SQL 执行失败时报错退出

## 0.1.0 - 2026-05-26

### 新增

- 初始化 Next.js 项目
- 添加数据总览、增长追踪、AI 分析和文章库页面，数据全部读取自 PostgreSQL
- 添加公众号、文章、指标快照、每日基准、AI 分析结果和导入任务等数据模型
- 添加中文文档 `README_zh.md`，并将 `README.md` 改为英文
- 接入 Better Auth，支持邮箱密码注册、登录和退出；看板页面需要登录后访问
- 添加产品落地页，数据总览移至 `/dashboard`
- 添加管理后台 `/admin`，支持创建账号、调整角色、封禁和解封用户
- 添加注册邮箱验证码和 SMTP 邮件发送
- 添加账号创建脚本 `create-account.sh`
- 注册时支持重新发送验证码，并要求再次输入密码确认

### 变更

- 注册时不再填写姓名，管理员创建账号时姓名改为选填；未填写时使用邮箱前缀
