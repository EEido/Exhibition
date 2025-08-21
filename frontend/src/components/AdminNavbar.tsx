// frontend/src/components/AdminNavbar.tsx
"use client"; //

import Link from "next/link";
import React from "react";
import { useAuth } from "@/context/AuthContext"; // <--- Import useAuth from your context file

const AdminNavbar: React.FC = () => {
  const { logout } = useAuth(); // Get the logout function from the context

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default link behavior
    await logout(); // Call the logout function
  };

  return (
    <nav className="bg-green-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link
          href="/admin/dashboard"
          className="text-2xl font-bold hover:text-green-200 transition-colors duration-200 dark:text-gray-100 dark:hover:text-green-200"
        >
          Admin
        </Link>
        <div className="flex space-x-6">
          <Link href="/admin/dashboard" className="hover:text-green-200 transition-colors duration-200 dark:text-gray-50 dark:hover:text-green-200">
            Dashboard
          </Link>
          <Link href="/admin/files" className="hover:text-green-200 transition-colors duration-200 dark:text-gray-50 dark:hover:text-green-200">
            Files
          </Link>
          <Link href="/admin/diary" className="hover:text-green-200 transition-colors duration-200 dark:text-gray-50 dark:hover:text-green-200">
            Diary
          </Link>
          <a
            href="#"
            onClick={handleLogout}
            className="hover:text-green-200 transition-colors duration-200 dark:text-gray-50 dark:hover:text-green-200 cursor-pointer"
          >
            Logout
          </a>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
