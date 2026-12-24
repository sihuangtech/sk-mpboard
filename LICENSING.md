# 许可证说明 / Licensing

> **English summary.** MpBoard is licensed under the **MIT + No Capture License (MITNC-1.1)**. It is a **source-available** license, not an OSI-approved open-source license. Non-Excluded parties receive MIT-style rights to use, copy, modify, distribute, sublicense, and sell the work, including commercially. Excluded Parties, as defined in [LICENSE](LICENSE), receive no rights. The [LICENSE](LICENSE) text controls.

本项目采用 **MIT + No Capture License（MITNC-1.1）** 发布。完整条款见根目录 [LICENSE](LICENSE)。本文件只是便于理解的说明，不构成法律意见；如有不一致，以 LICENSE 原文为准。

## 这是什么

MITNC-1.1 由 [the-shop/mitnc](https://github.com/the-shop/mitnc) 发布，SPDX 标识为 `LicenseRef-MITNC-1.1`。`NC` 指 **No Capture**，不是 NonCommercial。

它属于 **source-available** 许可，不是 OSI 认可的开源许可：它对特定行为主体设置了排除条款，不符合 OSI 开源定义第 5 条。GitHub 会将其识别为 `Other`。

对未被排除的主体，它提供接近 MIT 的广泛权利：可以免费使用、复制、修改、合并、发布、分发、再许可和销售，包括商业使用。对 Excluded Party，以及为其运行的抓取、训练、推理、评测等服务，许可不授予任何权利。

## 排除对象与安全港（摘要）

Excluded Party 的核心是行为判断：某个实体用公开的第三方作品训练或委托训练通用/基础模型，并针对该模型、其系列或后继：

- 对公众限制合法的科学研究、软件、防御性安全或 AI/ML 研究（如预训练、架构、tokenizer、优化器、scaling），却对内部或特权模型保留不受限的能力；或
- 向受邀、筛选、政府选定或独家伙伴提供前沿模型或能力等级，却不向公众按公开、非歧视、可实际获得的条款提供基本等价的能力。

完整定义（含关联公司、承包商、云分发商、安全港、30 天恢复条款等）以 [LICENSE](LICENSE) 第 2 条为准。没有官方名单或登记处，是否适用需要依据条款和可验证事实判断。

## 在本项目中如何适用

- 项目原创代码、文档、配置和资源：MITNC-1.1，版权声明为 `Copyright (c) 2026 sihuangtech`。
- 第三方依赖和第三方素材保留其各自许可；MITNC-1.1 不改变它们的许可。直接依赖清单见 [NOTICE.md](NOTICE.md)。
- 提交贡献即表示你同意按 MITNC-1.1 授权该贡献，并确认你有权提交；详见 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 再分发时请保留完整的 [LICENSE](LICENSE)、版权声明、SPDX 标识及任何权利管理信息，不要移除或修改它们。
- 不要移除上游 MIT、Apache-2.0、BSD、GPL 等第三方声明；本项目许可不能覆盖你无权重新许可的代码。

## 版本说明

MITNC-1.0 是 2026-12-19 发布的初版，名为 “MIT + NO CLAUDE License”，明确排除 Anthropic, PBC。上游于 2026-12-24 发布 MITNC-1.1，将其改为不点名的行为规则，并冻结了 1.0。本项目采用最新的 1.1 文本。

- 上游：<https://github.com/the-shop/mitnc>
- v1.1 原文：<https://github.com/the-shop/mitnc/blob/v1.1/LICENSE>
- v1.0 冻结文本：<https://github.com/the-shop/mitnc/blob/v1.0/LICENSE>

## 来源与校验

本仓库 [LICENSE](LICENSE) 取自上游 v1.1，仅将版权行 `Copyright (c) 2026 The Shop` 替换为 `Copyright (c) 2026 sihuangtech`，其余文本未改。上游 v1.1 LICENSE 的 SHA-256 为 `0949c23956044756098dd944286457dcaceb2d894a81a5b9e5705468c3a9b35b`。

## 不是法律意见

MITNC-1.1 按“原样”提供，不附任何担保。若需在特定法域落地或用于商业分发，请咨询合格法律专业人士。
