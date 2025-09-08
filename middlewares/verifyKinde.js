// middlewares/verifyKinde.js
import { jwtVerify, importJWK } from "jose";
import dotenv from "dotenv";

dotenv.config();

const getKindeJWKS = async () => {
  const res = await fetch(
    `${process.env.KINDE_ISSUER_URL}/.well-known/jwks.json`
  );
  const { keys } = await res.json();
  return keys[0]; // assuming only 1 key in JWKS
};

export const verifyKinde = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing token" });
    }

    const token = authHeader.split(" ")[1];

    const keyData = await getKindeJWKS();
    const publicKey = await importJWK(keyData, "RS256");

    const { payload } = await jwtVerify(token, publicKey, {
      issuer: process.env.KINDE_ISSUER_URL,

      // audience: process.env.KINDE_AUDIENCE,
    });

    req.user = payload; // ✅ contains sub, email, etc.
    next();
  } catch (err) {
    console.error("Kinde verification failed:", err.message);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};
