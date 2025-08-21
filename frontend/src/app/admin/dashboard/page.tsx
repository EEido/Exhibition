// frontend/src/app/admin/dashboard/page.tsx
"use client"; // This is a Client Component

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext"; // Import your useAuth hook

const AdminDashboardPage: React.FC = () => {
  const { user, isAdmin, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Wait until authentication status is loaded
    if (!loading) {
      // If not authenticated or not an admin, redirect to login
      if (!isAuthenticated || !isAdmin) {
        router.push("/auth/login?message=Access Denied: Admin required");
      }
    }
  }, [loading, isAuthenticated, isAdmin, router]);

  // Show a loading state or redirecting message while auth is being checked
  if (loading || !isAuthenticated || !isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <p className="text-xl">Loading admin dashboard or redirecting...</p>
      </div>
    );
  }

  // Render the dashboard content only if authenticated as admin
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8">
      <div className="container mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-lg mb-4">
          Welcome, <span className="font-semibold text-blue-600 dark:text-blue-400">{user?.username || "Admin"}</span>! This is your central hub for
          managing the NexGram Blog.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {/* Card 1: Manage Users */}
          <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg shadow-sm border border-blue-200 dark:border-blue-700">
            <h2 className="text-2xl font-semibold mb-3 text-blue-800 dark:text-blue-200">Manage Users</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">View, edit, and delete user accounts. Assign roles and permissions.</p>
            <button
              onClick={() => router.push("/admin/users")} // Assuming a /admin/users page will be created
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              Go to Users
            </button>
          </div>

          {/* Card 2: Manage Blog Posts */}
          <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg shadow-sm border border-green-200 dark:border-green-700">
            <h2 className="text-2xl font-semibold mb-3 text-green-800 dark:text-green-200">Manage Blog Posts</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">Create, edit, publish, or unpublish blog posts and categories.</p>
            <button
              onClick={() => router.push("/admin/posts")} // Assuming a /admin/posts page
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
            >
              Go to Posts
            </button>
          </div>

          {/* Card 3: Manage Files */}
          <div className="bg-purple-50 dark:bg-purple-900 p-6 rounded-lg shadow-sm border border-purple-200 dark:border-purple-700">
            <h2 className="text-2xl font-semibold mb-3 text-purple-800 dark:text-purple-200">Manage Files</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">Upload, view, and organize media files for the blog.</p>
            <button
              onClick={() => router.push("/admin/files")}
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
            >
              Go to Files
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
