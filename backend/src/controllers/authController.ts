import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler";

const prisma = new PrismaClient();

// Handler for creating a new user (the current POST /users route logic)
export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const { username, email, password, bio, avatarUrl } = req.body;

  if (!username || !email || !password) {
    res.status(400).json({ message: "Username, email, and password are required." });
    return;
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        role: "USER", // Default new users to USER role via this endpoint
        bio,
        avatarUrl,
      },
    });

    const { password: userPassword, ...userWithoutPassword } = newUser;
    res.status(201).json(userWithoutPassword);
  } catch (error: any) {
    if (error.code === "P2002") {
      res.status(409).json({ message: "Username or email already exists." });
    } else {
      console.error("Error during user registration:", error);
      res.status(500).json({ message: "Error creating user" });
    }
  }
});

// Handler for user login
export const loginAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: "Email and password are required." });
    return;
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user || user.role !== "ADMIN") {
      res.status(401).json({ message: "Invalid credentials." });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      res.status(401).json({ message: "Invalid credentials." });
      return;
    }

    const token = jwt.sign({ userId: user.id, username: user.username, email: user.email, role: user.role }, process.env.JWT_SECRET as string, {
      expiresIn: "1h",
    });

    const { password: userPassword, ...userWithoutPassword } = user;
    res.status(200).json({
      message: "Login successful!",
      token, // Your backend's JWT
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Error during user login:", error);
    res.status(500).json({ message: "Internal server error during login." });
  }
});
