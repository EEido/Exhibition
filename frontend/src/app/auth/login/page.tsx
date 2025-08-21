// frontend/src/app/auth/login/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext"; // Correct import path

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  // Get login, isAuthenticated, user, and loading from the AuthContext
  const { login: authLogin, isAuthenticated, user, loading: authContextLoading } = useAuth();

  useEffect(() => {
    // Only attempt to redirect if AuthContext has finished loading
    if (!authContextLoading) {
      if (isAuthenticated) {
        if (user?.role === "ADMIN") {
          router.replace("/admin/dashboard");
        } else {
          router.replace("/");
        }
      }
    }
  }, [isAuthenticated, user, router, authContextLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError("Please enter both email and password.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${backendUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Now expecting only `token` and `user` from the backend
        if (data.token && data.user) {
          authLogin(data.token, data.user); // Call the simplified login function
        } else {
          throw new Error("Login response missing token or user data.");
        }
      } else {
        setError(data.message || "Login failed. Please check your credentials.");
      }
    } catch (err: unknown) {
      console.error("Network or unexpected error during login:", err);
      if (err instanceof Error) {
        setError(err.message);
      } else if (typeof err === "string") {
        setError(err);
      } else {
        setError("An unexpected error occurred. Please check your network connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Show a loading state if AuthContext is still determining auth status
  if (authContextLoading || isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center dark:bg-gray-950">
        <p className="dark:text-white">Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 dark:bg-gray-950">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-lg shadow-xl dark:bg-gray-800">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">Log in to NexGram Admin</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative dark:bg-red-900 dark:border-red-700 dark:text-red-100"
              role="alert"
            >
              {error}
            </div>
          )}

          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="input-field mb-3 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:focus:border-blue-400"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="input-field mb-3 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:focus:border-blue-400"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="btn btn-primary w-full py-2 px-4 text-sm font-medium" disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </button>
          </div>
        </form>
        <div className="text-center text-sm text-gray-600 dark:text-gray-300">
          <p>This is an admin-only login.</p>
        </div>
      </div>
    </div>
  );
}
