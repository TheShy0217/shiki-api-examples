# FastGPT OpenAI-Compatible API Setup

This guide shows how to connect FastGPT to an OpenAI-compatible API gateway.

## Required Values

```text
Base URL: http://156.238.251.242:3000/v1
API Key: sk-your-shiki-api-key
Model: gpt-4o-mini
```

## Steps

1. Open the FastGPT admin panel.
2. Go to model provider or model configuration.
3. Add an OpenAI-compatible model provider.
4. Fill in:

```text
API Base URL: http://156.238.251.242:3000/v1
API Key: sk-your-shiki-api-key
Model Name: gpt-4o-mini
```

5. Save the configuration.
6. Create a test chat or workflow to verify the model.

## Troubleshooting

- `401 Unauthorized`: API key is wrong or disabled.
- `404 model not found`: model name is not supported.
- `timeout`: server cannot reach the API gateway.
- `quota exceeded`: account balance or quota is insufficient.
