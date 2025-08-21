// backend/src/routes/authRoute.ts
import { Router, Request, Response, NextFunction, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import asyncHandler from "../utils/asyncHandler";

dotenv.config();

const router = Router();

// Public route to register a new user
import { registerUser, loginAdmin } from "../controllers/authController"; // Import handlers

router.post("/register", asyncHandler(registerUser));

// Login route for admins
router.post("/login", asyncHandler(loginAdmin));

export default router;
