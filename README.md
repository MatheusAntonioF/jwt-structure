# JWT Structure

A small TypeScript project that recreates the core behavior of
[`jsonwebtoken`](https://github.com/auth0/node-jsonwebtoken) from scratch for
study purposes.

The goal is to understand how a JSON Web Token is assembled, signed, and
verified without relying on a JWT library. This implementation uses Node.js
crypto primitives directly and supports only the HS256 algorithm.

> [!WARNING]
> This project is educational and is not intended for production use. It does
> not provide the security hardening, validation, algorithm support, or
> compatibility guarantees of `jsonwebtoken`.

## How it works

A JWT contains three Base64URL-encoded segments:

```text
header.payload.signature
```

This project:

1. Creates a header declaring the `HS256` algorithm.
2. Adds `iat` and `exp` timestamps to the payload.
3. Encodes the header and payload with Base64URL.
4. Signs both segments with HMAC-SHA256 and a shared secret.
5. Recreates the signature during verification and rejects expired tokens.

The source is organized as follows:

```text
src/
├── index.ts                    # Executable usage example
└── jwt/
    ├── generateSignature.ts    # Shared HMAC-SHA256 operation
    ├── sign.ts                 # Token creation
    └── verify.ts               # Signature and expiration validation
```

## Requirements

- Node.js with Base64URL support
- Yarn

## Getting started

Install the dependencies:

```bash
yarn install --frozen-lockfile
```

Create a `.env` file in the project root:

```env
JWT_SECRET=replace-with-a-development-secret
```

Run the example in watch mode:

```bash
yarn dev
```

The example signs a payload, prints the generated token, verifies it with the
same secret, and prints the decoded payload.

To type-check the project:

```bash
yarn tsc --noEmit
```

## Current scope

The implementation currently demonstrates:

- HS256 token signing
- Base64URL encoding
- HMAC-SHA256 signature generation
- Signature verification
- Expiration validation

It does not currently cover features such as multiple algorithms, asynchronous
APIs, registered-claim validation, clock tolerance, key rotation, detailed
error types, or protection against malformed input.

Unlike the JWT specification and `jsonwebtoken`, which represent `iat` and
`exp` as NumericDate values in seconds, this study implementation currently
uses JavaScript timestamps in milliseconds.

## License

MIT
