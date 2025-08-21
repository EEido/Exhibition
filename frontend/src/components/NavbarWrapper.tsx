// frontend/src/components/NavbarWrapper.tsx
"use client"; // This is a client component because it uses a client-side hook (useAuth)

import React from "react";
import UserNavbar from "@/components/UserNavbar"; // Import UserNavbar component
import AdminNavbar from "@/components/AdminNavbar";
import { useAuth } from "@/context/AuthContext"; // <--- Import useAuth from your context file

const NavbarWrapper: React.FC = () => {
  const { isAdmin, loading } = useAuth(); // Access isAdmin and loading from the context

  // Display a loading state for the navbar while auth status is being determined
  // 'loading' from your AuthContext is perfect for this, as it indicates localStorage check
  if (loading) {
    return <nav className="bg-gray-800 p-4 text-white"></nav>;
  }

  // Render AdminNavbar if user is admin, otherwise render UserNavbar
  return isAdmin ? <AdminNavbar /> : <UserNavbar />;
};

export default NavbarWrapper;
