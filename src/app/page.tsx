"use client";
import Image from "next/image";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

export default function HomePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section
        id="home"
        className="grid grid-cols-1 md:grid-cols-3 items-center min-h-screen px-10 gap-6 bg-purple-100"
      >
        <div className="flex flex-col items-start justify-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Hi, I'm Areeba 👋
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            A passionate Web Developer building modern, responsive applications
            with Next.js, TypeScript, and TailwindCSS.
          </p>
          <a
            href="#contact"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-pink-300 transition"
          >
            Hire Me
          </a>
        </div>
        <div className="flex justify-center">
          <Image
            src="/a.jpg"
            alt="Profile"
            width={100}
            height={100}
            className="rounded-x-1 shadow-lg"
          />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="flex flex-col items-center justify-center min-h-screen text-center px-6 bg-pink-50"
      >
        <h1 className="text-4xl font-bold mb-6">About Me</h1>
        <Image
          src="/b.jpg"
          alt="About"
          width={500}
          height={500}
          className="rounded-xl shadow-md mb-6"
        />
        <p className="max-w-2xl text-gray-700">
          I'm a developer who loves crafting beautiful and functional websites.
          My focus is on creating smooth user experiences with clean code.
        </p>
      </section>

      {/* Skills Section */}
      <Skills />

      {/* Projects Section */}
      <Projects />

      {/* Contact Section */}
      <section
        id="contact"
        className="flex flex-col items-center justify-center min-h-screen text-center px-6 bg-blue-50"
      >
        <h1 className="text-4xl font-bold mb-6">Contact Me</h1>
        <p className="text-gray-700 mb-8">
          آپ مجھ سے براہِ راست رابطہ کر سکتے ہیں فارم کے ذریعے یا سوشل لنکس سے 👇
        </p>

        {/* Contact Form */}
        <form className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 space-y-4">
          <input
            type="text"
            placeholder="Areeba"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="areebayaqoob2421@gmail.com"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="contact me"
            rows={4}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Direct Contact Links */}
        <div className="flex space-x-6 mt-8">
          <a
            href="areebayaqoob2421@gmail.com"
            className="text-blue-600 hover:underline"
          >
            📧 Gmail
          </a>
          <a
            href="https://wa.me/+923491518661"
            target="_blank"
            rel="noopener"
            className="text-green-600 hover:underline"
          >
            💬 WhatsApp
          </a>
          <a
            href="https://github.com/areeba2421"
            target="_blank"
            rel="noopener"
            className="text-gray-900 hover:underline"
          >
            💻 GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yourlinkedin"
            target="_blank"
            rel="noopener"
            className="text-black-700 hover:underline"
          >
            🔗 LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
