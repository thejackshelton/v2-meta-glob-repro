# Reproduction steps:

1. Run `pnpm install`
2. Run `pnpm dev`
3. Navigate to `http://localhost:5173/`
4. Click the "Subscribe" button
5. See the error in the console, in either dev or preview mode

## Expected behavior

The error should not be thrown.

## Actual behavior

```shell
core.prod.mjs?v=163af181:510 Uncaught (in promise) TypeError: Cannot read properties of null (reading 'apply')
```