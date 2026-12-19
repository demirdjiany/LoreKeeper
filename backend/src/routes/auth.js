import bcrypt from "bcrypt";
import express from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import authenticateToken from "../middleware/auth.js";
import { prisma } from "../prisma.js";

const router = express.Router();

const registerSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  password: z.string().min(1, "Enter your password"),
});

router.post("/register", async (req, res) => {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
    });
  }

  //checks if email already used
  const existingUser = await prisma.user.findUnique({
    where: {
      email: result.data.email,
    },
  });

  if (existingUser) {
    return res.status(409).json({
      message: "Email already registered",
    });
  }

  //hashes password
  const password = result.data.password;
  const passwordHash = await bcrypt.hash(password, 12);

  //create a new user and store it in the database
  const newUser = await prisma.user.create({
    data: {
      email: result.data.email,
      passwordHash: passwordHash,
    },
    select: {
      id: true,
      email: true,
    },
  });

  return res.status(201).json({
    message: "Account created successfully",
    user: newUser,
  });
});

router.post("/login", async (req, res) => {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: result.error.issues[0].message,
    });
  }

  //checks for an existing user
  const existingUser = await prisma.user.findUnique({
    where: {
      email: result.data.email,
    },
  });

  if (!existingUser) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  //checks for valid password
  const plainPassword = result.data.password;
  const hashedPassword = existingUser.passwordHash;

  const passwordMatch = await bcrypt.compare(plainPassword, hashedPassword);

  if (!passwordMatch) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  //JWT token
  const token = jwt.sign({ userId: existingUser.id }, process.env.JWT_SECRET, {
    expiresIn: "1hr",
  });

  //returning the userInfo to the frontend
  return res.status(200).json({
    message: "Login successful",
    token: token,
    user: {
      id: existingUser.id,
      email: existingUser.email,
    },
  });
});

router.get("/me", authenticateToken, async (req, res) => {
  //get the user from prisma
  const user = await prisma.user.findUnique({
    where: {
      id: req.userId,
    },
    select: {
      id: true,
      email: true,
      createdAt: true,
    },
  });

  //validate the user
  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  if (user) {
    return res.status(200).json({
      user: user,
    });
  }
});

export default router;
