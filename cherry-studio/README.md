# Cherry Studio OpenAI-Compatible API Setup

This guide shows how to configure Cherry Studio with an OpenAI-compatible API gateway.

## Required Values

```text
Provider Type: OpenAI Compatible
Base URL: http://156.238.251.242:3000/v1
API Key: sk-your-shiki-api-key
Model: gpt-4o-mini
```

## Steps

1. Open Cherry Studio.
2. Go to model provider settings.
3. Add a new provider.
4. Choose `OpenAI Compatible`.
5. Fill in the Base URL:

```text
http://156.238.251.242:3000/v1
```

6. Fill in your API key.
7. Add supported model names.
8. Save and send a test message.

## Tips

- Do not add `/chat/completions` to the Base URL unless the app specifically asks for the full endpoint.
- Most OpenAI-compatible tools expect `/v1` as the Base URL.
- If streaming fails, try disabling streaming once to test basic connectivity.
