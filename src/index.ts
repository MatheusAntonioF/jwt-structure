import { sign } from "./jwt/sign";
import { verify } from "./jwt/verify";

const token = sign({
  exp: Date.now() + 24 * 60 * 60 * 1000,
  data: {
    sub: "matheus",
  },
  secret: process.env.JWT_SECRET!,
});

const isVerified = verify({ token, secret: process.env.JWT_SECRET! });

console.log("🚀 ~ token:", token);
console.log("🚀 ~ isVerified:", isVerified);
