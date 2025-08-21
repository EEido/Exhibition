// frontend/src/app/admin/page.tsx
"use client";

import { useEffect } from "react";
import { notFound } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AdminPage() {
  const { user, isAuthenticated, isAdmin, loading, logout } = useAuth();

  useEffect(() => {
    // If authentication state is still loading, wait.
    // Returning null here prevents the UI from rendering until state is determined.
    if (loading) {
      return;
    }

    // If not logged in at all, or logged in but NOT an admin, trigger notFound()
    // This will display the 404 page at the current URL.
    if (!isAuthenticated || !isAdmin) {
      notFound(); // This function will cause the not-found.tsx page to render.
      return; // Stop further execution in this effect
    }
    // If isAuthenticated AND isAdmin are true, the component will proceed to render its content.
  }, [isAuthenticated, isAdmin, loading]); // Dependencies for the effect

  // NEW: Show nothing (null) while loading. Once 'loading' is false,
  // either the content below will render (if authorized), or notFound() will have been called.
  if (loading) {
    return null; // Render nothing while the auth context is loading its initial state.
  }

  // If we reach here, the user is authenticated AND is an admin
  // This content will only render if the conditions are met after loading is false.
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50 dark:bg-gray-950 dark:text-gray-100">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-lg shadow-xl dark:bg-gray-800">
        <h1 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-xl text-center dark:text-gray-200">
          Welcome, {user?.username} ({user?.role})!
        </p>
        <p className="mt-4 text-lg text-gray-700 text-center dark:text-gray-300">This is a protected page, only visible to administrators.</p>
        <div className="mt-8 text-center">
          <button onClick={logout} className="btn btn-secondary px-6 py-2 text-lg">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
