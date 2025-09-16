import Link from "next/link";
import React from "react";

const About: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white bg-opacity-80 backdrop-blur-sm shadow-sm py-4 px-8 flex justify-end gap-6 text-gray-700 text-sm z-10">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/about" className="hover:text-black">About</Link>
        <Link href="/contact" className="hover:text-black">Contact</Link>
      </nav>

      {/* Content */}
      <section className="flex items-center justify-center px-8 pt-28 pb-16 max-w-3xl mx-auto text-center">
        <div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">About</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            This version uses a bold hero banner with overlay text for the Home page,
            while keeping sub-pages clean and minimal.
          </p>
        </div>
      </section>
    </main>
  );
};

export default About;
