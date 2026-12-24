# 安全策略 / Security Policy

> **English summary.** Please report vulnerabilities privately through the repository's **Security → Report a vulnerability** flow, not in public issues. If that is unavailable, email **developer@skstudio.cn**. Do not include real credentials or production data. Supported version: 0.1.x.

## 支持的版本

| 版本 | 是否接收安全修复 |
| --- | --- |
| 0.1.x | 是 |

## 如何报告

请**不要**在公开 Issue、PR 或 Discussions 中披露漏洞、真实用户数据、公众号数据或凭据。

- 首选：本仓库 **Security → Report a vulnerability**（GitHub 私密漏洞报告）；
- 如该入口不可用：发送邮件至 **developer@skstudio.cn**，标题注明 `[sk-mpboard security]`。

报告里请写明：

- 受影响的版本或提交、运行环境；
- 复现步骤、观察到的实际影响；
- 最小复现或概念验证（如涉及密钥、令牌或真实数据，请使用虚构的占位内容）。

我们通常会在 7 天内确认收到，并在修复发布后说明处理结果；如你愿意署名，我们会在修复说明中致谢。

## 重点关注范围

- 登录、会话、邮箱验证码与密码重置：验证绕过、会话固定、越权、角色提升；
- 多账号/公众号权限隔离：`AccountMembership` 越权读取或修改其他账号的文章、指标、标签或分析结果；
- 管理员页面 `/admin` 及相关 server actions 的权限校验；
- `BETTER_AUTH_SECRET`、`SMTP_*`、`OPENAI_API_KEY`、`DATABASE_URL` 等凭据泄露；
- SQL/Prisma 查询注入、XSS、CSRF、SSRF、任意文件读取或上传；
- 依赖或配置导致的远程代码执行。

## 不在范围内

- 仅影响用户自己浏览器的 self-XSS；
- 未说明实际影响的自动化扫描或纯理论性报告；
- 第三方服务（微信、OpenAI、SMTP 服务商、PostgreSQL 等）自身的问题；
- 社会工程学、物理访问或单纯的刷量型拒绝服务。
