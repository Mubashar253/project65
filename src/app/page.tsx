"use client";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md z-50 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          {/* Left - Logo / Name */}
          <h1 className="text-2xl font-extrabold text-purple-400 tracking-wide">
            Cosmic AI Hub
          </h1>

          {/* Right - Links */}
          <div className="flex gap-8 text-lg">
            <a href="#home" className="hover:text-purple-300 transition">Home</a>
            <a href="#features" className="hover:text-purple-300 transition">Features</a>
            <a href="#projects" className="hover:text-purple-300 transition">Projects</a>
            <a href="#contact" className="hover:text-purple-300 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-5xl font-extrabold text-purple-400 mb-6 drop-shadow-lg">
          Welcome to Cosmic AI Hub
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
          Hi, I’m <span className="font-bold text-white">Mubashar Hassan</span> 🚀  
          This is my interactive portfolio project made with Next.js 15 + Tailwind CSS.  
          Explore features, projects, and get in touch with me.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#features" className="bg-purple-600 px-6 py-3 rounded-lg shadow-lg hover:bg-purple-700 transition">
            Explore Features
          </a>
          <a href="#contact" className="border border-purple-400 px-6 py-3 rounded-lg hover:bg-purple-400 hover:text-black transition">
            Contact Me
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gray-900/60 backdrop-blur-md">
        <h3 className="text-4xl font-bold text-center text-purple-300 mb-12">Features</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-6 bg-black/50 rounded-xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-bold text-purple-400 mb-3">AI Integration</h4>
            <p className="text-gray-300">Cutting-edge AI powered solutions for the future.</p>
          </div>
          <div className="p-6 bg-black/50 rounded-xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-bold text-purple-400 mb-3">Cosmic Design</h4>
            <p className="text-gray-300">Beautiful UI with a futuristic cosmic theme.</p>
          </div>
          <div className="p-6 bg-black/50 rounded-xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-bold text-purple-400 mb-3">VIP Portfolio</h4>
            <p className="text-gray-300">Showcase your info, skills, and projects in style.</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <h3 className="text-4xl font-bold text-center text-purple-300 mb-12">Projects</h3>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-black/50 p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <Image src="/hassan.jpg" alt="Project 1" width={600} height={400} className="rounded-lg mb-4" />
            <h4 className="text-xl font-bold text-purple-400">AI Dashboard</h4>
            <p className="text-gray-300">A futuristic dashboard powered by AI insights.</p>
          </div>
          <div className="bg-black/50 p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <Image src="/hassan.jpg" alt="Project 2" width={600} height={400} className="rounded-lg mb-4" />
            <h4 className="text-xl font-bold text-purple-400">Cosmic Portfolio</h4>
            <p className="text-gray-300">An interactive portfolio with glowing cosmic effects.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-900/60 backdrop-blur-md text-center">
        <h3 className="text-4xl font-bold text-purple-300 mb-6">Get in Touch</h3>
        <p className="text-gray-300 mb-6">
          📧 Email: <span className="font-bold">hassanmubashar101@gmail.com</span> <br />
          📱 WhatsApp: <span className="font-bold">03472750600</span>
        </p>
        <a href="mailto:hassanmubashar101@gmail.com" className="bg-purple-600 px-8 py-3 rounded-lg shadow-lg hover:bg-purple-700 transition">
          Send Email
        </a>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 bg-black/70">
        © {new Date().getFullYear()} Mubashar Hassan | Cosmic AI Hub ✨
      </footer>
    </div>
  );
}
