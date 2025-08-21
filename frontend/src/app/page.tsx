// frontend/src/app/page.tsx
import Link from "next/link";
import Image from "next/image"; // Import Image component for optimized images
import MusicalKeyboard from "@/components/MusicalKeyboard";

export default async function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-8 md:p-24 bg-gray-50 text-gray-800 dark:bg-gray-950 dark:text-gray-100">
      {/* Hero Banner Section */}
      <section className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-center gap-12 p-8 bg-white rounded-lg shadow-xl overflow-hidden dark:bg-gray-800">
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight dark:text-white">
            Welcome to My <span className="text-blue-600 dark:text-blue-400">Personal Blog</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200">
            Here, I share my thoughts, experiences, and interests across various aspects of life, including my favorite books and KDramas. Join me on
            this journey of discovery!
          </p>
          <div className="mt-8">
            <Link href="/life" className="btn btn-primary text-lg px-6 py-3">
              Explore My Latest Posts
            </Link>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center items-center">
          <div className="relative w-80 h-80 md:w-full md:h-96 bg-gray-200 rounded-lg overflow-hidden shadow-lg flex items-center justify-center dark:bg-gray-700">
            <Image src="/images/hero-placeholder.svg" alt="Hero Image Placeholder" layout="fill" objectFit="cover" className="rounded-lg" />
          </div>
        </div>
      </section>

      {/* NEW: Musical Keyboard Section */}
      <section className="mt-12 w-full max-w-4xl">
        {" "}
        {/* Margin top to separate from hero */}
        <MusicalKeyboard />
      </section>
    </main>
  );
}
