# AI API Integration Examples

OpenAI-compatible API integration guides for Dify, FastGPT, NextChat, Cherry Studio, Python, and Node.js.

Chinese guide: [README.zh-CN.md](./README.zh-CN.md)

This repository helps developers quickly connect AI apps and tools to an OpenAI-compatible API gateway.

## What You Can Do

- Use one API format across multiple model providers.
- Configure common AI tools with a custom Base URL.
- Test API keys with Python and Node.js examples.
- Troubleshoot common connection and model errors.

## Quick Start

Use the values below to test Shiki API:

```text
Platform: Shiki API
Base URL: http://156.238.251.242:3000/v1
API Key: sk-your-shiki-api-key
```

For production use, it is recommended to bind a domain name and enable HTTPS, then replace the IP address with your final API domain.

Most tools that support OpenAI-compatible APIs need only two values:

```text
Base URL: http://156.238.251.242:3000/v1
API Key: sk-your-shiki-api-key
```

## Guides

- [Dify Integration](./dify/README.md)
- [FastGPT Integration](./fastgpt/README.md)
- [NextChat Integration](./nextchat/README.md)
- [Cherry Studio Integration](./cherry-studio/README.md)
- [Python Example](./python/README.md)
- [Node.js Example](./node/README.md)
- [Common Errors](./errors/README.md)

## Example Models

Model names depend on your API platform. Common examples:

```text
gpt-4o-mini
gpt-4o
claude-3-5-sonnet
gemini-1.5-pro
```

Check your platform's model list before using a model name.

## Need A Ready-To-Use API Gateway?

If you need an OpenAI-compatible API gateway with online recharge, usage logs, and multi-model access, you can try:

```text
Shiki API
http://156.238.251.242:3000
```

New users can receive a small test quota to verify the integration first.

## Disclaimer

This repository is for integration examples only. Always follow the terms of your upstream model providers and local laws.
