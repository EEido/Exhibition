// frontend/src/app/context/AuthContext.tsx
"use client"; // This directive indicates it's a Client Component

import { useState, useEffect, useCallback, createContext, useContext, ReactNode } from "react";
import { useRouter } from "next/navigation";

// 1. Define the type for your User object (from backend response)
interface User {
  id: string;
  username: string;
  email: string;
  bio?: string;
  avatarUrl?: string;
  role: "USER" | "ADMIN"; // This is crucial for role-based access
}

// 2. Define the shape of your authentication context
interface AuthContextType {
  user: User | null; // The currently logged-in user's data from your backend
  token: string | null; // The JWT token from your backend
  isAuthenticated: boolean; // Derived state: true if user and token exist
  isAdmin: boolean; // Derived state: true if user is admin
  // The login function now only accepts the backendToken and user object
  login: (backendToken: string, user: User) => void;
  logout: () => Promise<void>; // Function to log out
  loading: boolean; // State to indicate if initial loading from localStorage is complete
  error: string | null; // Any error during auth operations
}

// 3. Create the context with a default value (undefined as it will be provided by AuthProvider)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper Functions for Token and User data management in localStorage
const AUTH_TOKEN_KEY = "token";
const AUTH_USER_KEY = "user";

const getToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }
  return null;
};

const removeToken = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
};

const getUserFromLocalStorage = (): User | null => {
  if (typeof window !== "undefined") {
    const storedUser = localStorage.getItem(AUTH_USER_KEY);
    if (storedUser) {
      try {
        return JSON.parse(storedUser) as User;
      } catch (e) {
        console.error("Failed to parse stored user data:", e);
        return null;
      }
    }
  }
  return null;
};

const setUserInLocalStorage = (user: User): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  }
};

const removeUserFromLocalStorage = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_USER_KEY);
  }
};

// 4. AuthProvider Component: Manages the authentication state and provides it
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true); // Initial loading for localStorage check
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  // Effect to load initial auth state from localStorage on component mount
  useEffect(() => {
    const initializeAuthFromLocalStorage = () => {
      const storedToken = getToken();
      const storedUser = getUserFromLocalStorage();

      if (storedToken && storedUser) {
        setUser(storedUser);
        setToken(storedToken);
      } else {
        // If no stored data or corrupted, ensure a clean logout state
        handleLogoutClientSideOnly();
      }
      setLoading(false); // Finished initial loading check
    };

    initializeAuthFromLocalStorage();
  }, []); // Empty dependency array ensures this runs once on mount

  // Helper function for client-side logout (clears local state)
  const handleLogoutClientSideOnly = useCallback(() => {
    setToken(null);
    setUser(null);
    removeToken();
    removeUserFromLocalStorage();
  }, []);

  // Function to handle user login
  const login = useCallback(
    (backendToken: string, newUser: User) => {
      setError(null);
      setLoading(true);

      try {
        // Store your backend's token and user data in state and localStorage
        setUser(newUser);
        setToken(backendToken);
        setUserInLocalStorage(newUser);
        localStorage.setItem(AUTH_TOKEN_KEY, backendToken); // Set token in local storage

        // Redirection is handled by LoginPage's useEffect
      } catch (err: unknown) {
        console.error("Login error:", err);
        setError(`Login failed: ${err instanceof Error ? err.message : String(err)}`);
        // Clear any partially set state on login failure
        handleLogoutClientSideOnly();
      } finally {
        setLoading(false);
      }
    },
    [handleLogoutClientSideOnly]
  );

  // Function to handle user logout
  const logout = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const currentToken = getToken();
      if (currentToken) {
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/logout`, {
            method: "POST",
            headers: { Authorization: `Bearer ${currentToken}` },
          });
          if (!response.ok) {
            console.warn("Backend logout endpoint failed (HTTP error), but proceeding with client-side logout.");
          }
        } catch (err) {
          console.warn("Backend logout API call failed (network error), but proceeding with client-side logout:", err);
        }
      }

      // Perform client-side logout (clears local state)
      handleLogoutClientSideOnly();

      // Redirect to homepage after logout (with a small delay for state to settle)
      setTimeout(() => {
        router.push("/");
      }, 50); // 50ms delay to allow state/localStorage to update before navigation
    } catch (err: unknown) {
      console.error("Logout error:", err);
      setError(`Logout failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  }, [router, handleLogoutClientSideOnly]);

  // Derived states for convenience
  const isAuthenticated = !!token && !!user;
  const isAdmin = isAuthenticated && user?.role === "ADMIN";

  // 5. Provide the context values to children components
  const authContextValue: AuthContextType = {
    user,
    token,
    isAuthenticated,
    isAdmin,
    loading,
    error,
    login,
    logout,
  };

  return <AuthContext.Provider value={authContextValue}>{children}</AuthContext.Provider>;
};

// 6. Custom Hook to consume the AuthContext easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
