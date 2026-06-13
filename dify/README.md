# Dify OpenAI-Compatible API Setup

This guide shows how to connect Dify to an OpenAI-compatible API gateway.

## Required Values

```text
Base URL: http://156.238.251.242:3000/v1
API Key: sk-your-shiki-api-key
Model: gpt-4o-mini
```

## Steps

1. Open Dify admin console.
2. Go to `Settings` -> `Model Provider`.
3. Choose `OpenAI` or `OpenAI-Compatible`.
4. Enter your API key.
5. Set the API endpoint or Base URL:

```text
http://156.238.251.242:3000/v1
```

6. Add the model name supported by your API platform.
7. Save and test the model.

## Notes

- If Dify asks for endpoint instead of Base URL, use the same value.
- If the model test fails, check whether the model name exists on your API platform.
- If your platform uses a different route, follow the platform documentation.

## Common Model Test Request

```text
Say hello in one sentence.
```

If Dify returns a normal response, the integration is working.
