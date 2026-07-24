# Repository Guidelines

## Project Structure & Module Organization

This repository is a compact TypeScript demonstration of signing and verifying
HS256 JSON Web Tokens without a JWT library.

- `src/index.ts` is the executable example and reads `JWT_SECRET` from the
  environment.
- `src/jwt/sign.ts` builds the JWT header and payload.
- `src/jwt/verify.ts` validates the signature and expiration timestamp.
- `src/jwt/generateSignature.ts` contains the shared HMAC-SHA256 operation.
- `tsconfig.json` enables strict TypeScript and NodeNext module behavior.

Keep JWT primitives in `src/jwt/`. Put orchestration or usage examples in
`src/index.ts` rather than coupling them to the signing helpers.

## Build, Test, and Development Commands

Use Yarn; `yarn.lock` is the committed dependency lockfile.

- `yarn install --frozen-lockfile` installs the exact dependency versions.
- `yarn dev` runs `src/index.ts` with `tsx` in watch mode and loads `.env`.
- `yarn tsc --noEmit` type-checks the project without generating build output.

Create a local `.env` containing `JWT_SECRET=replace-with-a-development-secret`
before running the example. Do not commit secrets.

## Coding Style & Naming Conventions

Follow the existing TypeScript style: two-space indentation, double quotes,
semicolons, trailing commas in multiline constructs, and named exports.
Use `camelCase` for functions and files (for example,
`generateSignature.ts`), `PascalCase` for types or interfaces, and descriptive
option-object interfaces such as `ISignOptions`. Preserve strict typing; avoid
adding non-null assertions or `any` unless the boundary genuinely requires it.
No formatter or linter is configured, so match nearby code and run the
type-checker before submitting changes.

## Testing Guidelines

There is currently no automated test framework or coverage requirement. For
behavior changes, add focused tests when introducing a test runner; cover valid
tokens, altered signatures, malformed input, and expired payloads. Until then,
run `yarn tsc --noEmit` and exercise `yarn dev` with a non-production secret.
Never print or fixture real credentials.

## Commit & Pull Request Guidelines

History currently contains only `initial commit`, so no formal convention is
established. Use short, imperative commit subjects such as
`Handle malformed token segments`. Pull requests should explain the behavior
changed, note validation commands run, and call out security-sensitive choices.
Link related issues when available. Screenshots are unnecessary unless output
or documentation presentation changes.
