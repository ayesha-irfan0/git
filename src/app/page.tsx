import Link from "next/link";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white bg-opacity-80 backdrop-blur-sm shadow-sm py-4 px-8 flex justify-end gap-6 text-gray-700 text-sm z-10">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/about" className="hover:text-black">About</Link>
        <Link href="/contact" className="hover:text-black">Contact</Link>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center">
        {/* Background Image */}
        <Image
          src="/home.jpg"
          alt="Hero Background"
          fill
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text */}
        <div className="relative text-center text-white px-6">
          <h1 className="text-5xl font-bold mb-6">Hero Banner Layout</h1>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed">
            A modern full-width hero image with text overlay, giving your site
            a strong professional first impression.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;
