import "dotenv/config";
import express from "express";
import { configurePassport } from "./config/passport.js";
import { corsMiddleware } from "./Controllers/Middleware/cors.js";
import { sessionMiddleware } from "./Controllers/Middleware/session.js";
import { passportMiddleware } from "./Controllers/Middleware/passport.js";
import exampleRoutes from "./Routes/Example.js";
import Auths from "./Routes/Auth.js";

const app = express();
const PORT = 5000;

configurePassport();

// ── 1. CORS ─────────────────────────────────────────────────
app.use(corsMiddleware);

// ── 2. Body parser ──────────────────────────────────────────
app.use(express.json());

// ── 3. Session ──────────────────────────────────────────────
app.use(sessionMiddleware);

// ── 4. Passport ───────────────────────────────────────────── 
app.use(passportMiddleware);

// ── 5. Routes ───────────────────────────────────────────────
app.use("/auth", Auths);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});