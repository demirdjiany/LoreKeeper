import express from "express";
import { z } from "zod";

const router = express.Router();
const registerSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default router;
