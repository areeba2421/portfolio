"use client";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-gray-900 text-white shadow-md z-50">
      {/* Left Side Logo */}
      <div className="flex items-center space-x-3">
        <Image
          src="/logo.png"
          alt="Logo"
          width={40}
          height={40}
          className="rounded-full"
        />
        <span className="font-bold text-lg">My Portfolio</span>
      </div>

      {/* Right Side Links */}
      <div className="space-x-6">
        <a href="#home" className="hover:text-gray-300">Home</a>
        <a href="#about" className="hover:text-gray-300">About</a>
        <a href="#skills" className="hover:text-gray-300">Skills</a>
        <a href="#projects" className="hover:text-gray-300">Projects</a>
        <a href="#contact" className="hover:text-gray-300">Contact</a>
      </div>
    </nav>
  );
}
