import { createHmac } from "node:crypto";
import { generateSignature } from "./generateSignature";

interface ISignOptions {
  data: Record<string, any>;
  exp: number;
  secret: string;
}

export function sign(options: ISignOptions) {
  const header = {
    alg: "HS256",
    typ: "JWT",
  };

  const payload = {
    ...options.data,
    // Issued at
    iat: Date.now(),
    exp: options.exp,
  };

  const base64EncodedHeader = Buffer.from(JSON.stringify(header)).toString(
    "base64url",
  );
  const base64EncodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url",
  );

  const signature = generateSignature({
    secret: options.secret,
    header: base64EncodedHeader,
    payload: base64EncodedPayload,
  });

  return `${base64EncodedHeader}.${base64EncodedPayload}.${signature}` as const;
}
