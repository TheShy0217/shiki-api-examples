# NextChat Custom API Setup

This guide shows how to configure NextChat with an OpenAI-compatible API gateway.

## Required Values

```text
Base URL: http://156.238.251.242:3000/v1
API Key: sk-your-shiki-api-key
Model: gpt-4o-mini
```

## Web UI Setup

1. Open NextChat.
2. Open settings.
3. Find `Custom Endpoint`, `API Host`, or `Base URL`.
4. Fill in:

```text
http://156.238.251.242:3000/v1
```

5. Fill in your API key:

```text
sk-your-shiki-api-key
```

6. Select or enter a supported model name.
7. Start a new chat and test.

## Environment Variable Example

If you deploy NextChat yourself, use values similar to:

```env
OPENAI_API_KEY=sk-your-shiki-api-key
BASE_URL=http://156.238.251.242:3000/v1
CUSTOM_MODELS=gpt-4o-mini,gpt-4o
```

Variable names may differ by NextChat version. Check your deployment documentation.
