// frontend/src/app/layout.tsx
// IMPORTANT: This file should NOT have "use client"; at the top.

import "./globals.css";
import { Inter } from "next/font/google";
import NavbarWrapper from "@/components/NavbarWrapper";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "NexGram Blog",
  description: "A personal blog powered by Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <NavbarWrapper />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
