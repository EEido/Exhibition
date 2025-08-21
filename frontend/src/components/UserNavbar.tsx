// frontend/src/components/UserNavbar.tsx
import Link from 'next/link';
import React from 'react'; // Added React import

const UserNavbar: React.FC = () => {
  return (
    <nav className="bg-gray-800 text-white p-4"> {/* Added background and text color */}
      <div className="container mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-bold hover:text-gray-300 transition-colors duration-200 dark:text-gray-100 dark:hover:text-gray-300"
        >
          NexGram Blog
        </Link>
        <div className="flex space-x-6">
          <Link href="/" className="hover:text-gray-300 transition-colors duration-200 dark:text-gray-50 dark:hover:text-gray-300">
            Home
          </Link>
          <Link href="/about" className="hover:text-gray-300 transition-colors duration-200 dark:text-gray-50 dark:hover:text-gray-300">
            About me
          </Link>
          <Link href="/life" className="hover:text-gray-300 transition-colors duration-200 dark:text-gray-50 dark:hover:text-gray-300">
            Life
          </Link>
          <Link href="/books" className="hover:text-gray-300 transition-colors duration-200 dark:text-gray-50 dark:hover:text-gray-300">
            Books
          </Link>
          <Link href="/kdrama" className="hover:text-gray-300 transition-colors duration-200 dark:text-gray-50 dark:hover:text-gray-300">
            KDrama
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;