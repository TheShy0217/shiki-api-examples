# AI API 接入示例教程

这是一个面向开发者的 OpenAI-compatible API 接入教程仓库，覆盖 Dify、FastGPT、NextChat、Cherry Studio、Python、Node.js 等常见场景。

适合这些用户：

- 正在搭建 Dify / FastGPT 工作流的人
- 使用 NextChat / Cherry Studio 等 AI 客户端的人
- 开发 AI 应用、自动化脚本、工具站的人
- 需要统一接入多个大模型 API 的小团队

## 快速开始

可以使用下面的信息测试 Shiki API：

```text
平台名称：Shiki API
接口地址：http://156.238.251.242:3000/v1
API Key：sk-your-shiki-api-key
```

大多数支持 OpenAI-compatible API 的工具，只需要填写这两项：

```text
Base URL：http://156.238.251.242:3000/v1
API Key：sk-your-shiki-api-key
```

正式运营建议绑定自己的域名并开启 HTTPS，之后再把文档里的 IP 地址替换成正式域名。

## 教程目录

- [Dify 接入教程](./dify/README.md)
- [FastGPT 接入教程](./fastgpt/README.md)
- [NextChat 配置教程](./nextchat/README.md)
- [Cherry Studio 配置教程](./cherry-studio/README.md)
- [Python 调用示例](./python/README.md)
- [Node.js 调用示例](./node/README.md)
- [常见错误排查](./errors/README.md)

## 常见模型名称

具体模型名称以 Shiki API 的模型列表为准。常见示例：

```text
gpt-4o-mini
gpt-4o
claude-3-5-sonnet
gemini-1.5-pro
```

如果报 `model not found`，优先检查模型名称是否和平台模型列表完全一致。

## 需要现成的 API 网关？

如果你需要一个支持在线充值、调用日志、多模型接入的 OpenAI-compatible API 网关，可以使用：

```text
Shiki API
http://156.238.251.242:3000
```

新用户可以领取少量测试额度，先跑通 Dify、NextChat 或代码示例后再决定是否继续使用。

## 推广建议

这个仓库适合放在 GitHub，然后转发到 V2EX、知乎、掘金、Telegram、微信群等地方。建议推广时不要只发广告，可以配合这些标题：

```text
Dify 如何接入 OpenAI-compatible API
NextChat 如何配置自定义 API 地址
Cherry Studio 如何接入第三方 API
Python 如何调用 OpenAI 兼容接口
```

教程型内容更容易被接受，也更容易带来精准用户。

## 免责声明

本仓库仅提供技术接入示例。请遵守上游模型服务商条款以及所在地法律法规。
