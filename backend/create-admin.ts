// backend/create-admin.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

// Load environment variables from .env (for DATABASE_URL)
dotenv.config();

const prisma = new PrismaClient();

async function createInitialAdmin() {
  // Define your admin credentials here
  // IMPORTANT: For real production, these would ideally come from more secure sources
  // (e.g., truly secure environment variables, or a prompt for input)
  const username = process.env.ADMIN_USERNAME || "admin"; // Default username
  const email = process.env.ADMIN_EMAIL || "admin@example.com"; // Default email
  const password = process.env.ADMIN_PASSWORD || "your_very_strong_initial_password"; // Default password

  if (password === "your_very_strong_initial_password") {
    console.warn("WARNING: Using default password for admin. Please change ADMIN_PASSWORD in .env!");
  }

  try {
    // Check if an admin user already exists (e.g., by email)
    const existingAdmin = await prisma.user.findUnique({
      where: { email },
    });

    if (existingAdmin) {
      console.log(`Admin user with email ${email} already exists. Skipping creation.`);
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the new admin user
    const newAdmin = await prisma.user.create({
      data: {
        username,
        email,
        role: "ADMIN", // Assuming you have a role field in your User model
        password: hashedPassword,
        // You could add an isAdmin: true or role: "ADMIN" field here if you extend your User model
        bio: "Site Administrator",
        avatarUrl: null,
      },
    });

    console.log(`🎉 Admin user "${newAdmin.username}" created successfully with ID: ${newAdmin.id}`);
    console.log("Remember to log in with this user and manage your site securely.");
  } catch (error: any) {
    if (error.code === "P2002") {
      // Unique constraint violation
      console.error(`Error: Admin user with email ${email} or username ${username} already exists.`);
    } else {
      console.error("Error creating initial admin:", error);
    }
  } finally {
    await prisma.$disconnect(); // Disconnect Prisma Client
  }
}

// Execute the function
createInitialAdmin();
