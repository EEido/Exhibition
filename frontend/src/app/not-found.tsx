// frontend/src/app/not-found.tsx (Example content)
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-8 bg-gray-50 dark:bg-gray-950 dark:text-gray-100">
      <h1 className="text-6xl font-extrabold text-gray-900 dark:text-white mb-4">404 - Page Not Found</h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">Return to main operations.</p>
      <Link href="/" className="btn btn-primary px-6 py-3 text-lg">
        Go to Homepage
      </Link>
    </div>
  );
}
