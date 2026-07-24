import { createHmac } from "node:crypto";
import { generateSignature } from "./generateSignature";

interface IVerifyOptions {
  token: `${string}.${string}.${string}`;
  secret: string;
}

export function verify({ token, secret }: IVerifyOptions) {
  const [encodedHeader, encodedPayload, signature] = token.split(".");

  const signatureToVerify = generateSignature({
    secret,
    header: encodedHeader as string,
    payload: encodedPayload as string,
  });

  if (signature !== signatureToVerify) {
    throw new Error("Invalid JWT token");
  }

  const decodedPayload = JSON.parse(
    Buffer.from(encodedPayload!, "base64url").toString("utf-8"),
  );

  // token está expirado
  if (decodedPayload.exp < Date.now()) {
    throw new Error("Expired token");
  }

  return decodedPayload;
}
