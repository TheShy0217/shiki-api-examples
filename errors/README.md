# Common OpenAI-Compatible API Errors

## 401 Unauthorized

Possible causes:

- API key is wrong.
- API key was deleted or disabled.
- The tool is using an old key.

Fix:

```text
Create a new API key and update the tool configuration.
```

## 403 Forbidden

Possible causes:

- Account is not allowed to use this model.
- IP, region, or permission rule blocked the request.

Fix:

```text
Check account permissions and model access rules.
```

## 404 Model Not Found

Possible causes:

- The model name is wrong.
- The platform does not expose this model.
- The model is disabled.

Fix:

```text
Open the model list and copy the exact model name.
```

## 429 Rate Limited

Possible causes:

- Too many requests.
- Token rate limit exceeded.
- Account quota is exhausted.

Fix:

```text
Reduce concurrency, change model, or recharge the account.
```

## 500 or 503 Server Error

Possible causes:

- API gateway is temporarily unavailable.
- Upstream model provider failed.
- Reverse proxy timeout.

Fix:

```text
Retry later, check service status, or switch to another model.
```

## Timeout

Possible causes:

- Network connection is unstable.
- The server cannot reach the API gateway.
- The selected model is responding slowly.

Fix:

```text
Test with a smaller model first, then check network and proxy settings.
```
