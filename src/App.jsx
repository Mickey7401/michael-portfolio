import React, { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "Logo 1", category: "Logo Design", image: "/images/logo-1.jpg" },
  { title: "Logo 2", category: "Logo Design", image: "/images/logo-2.jpg" },
  { title: "Logo 3", category: "Logo Design", image: "/images/logo-3.jpg" },
  { title: "Logo 4", category: "Logo Design", image: "/images/logo-4.jpg" },
  { title: "Logo 5", category: "Logo Design", image: "/images/logo-5.jpg" },
  { title: "Logo 6", category: "Logo Design", image: "/images/logo-6.jpg" },
  { title: "Logo 7", category: "Logo Design", image: "/images/logo-7.jpg" },
  { title: "Logo 8", category: "Logo Design", image: "/images/logo-8.jpg" },
  { title: "Logo 9", category: "Logo Design", image: "/images/logo-9.jpg" },

  { title: "Drawing 1", category: "Drawing", image: "/images/drawing-1.jpg" },
  { title: "Drawing 2", category: "Drawing", image: "/images/drawing-2.jpg" },
  { title: "Drawing 3", category: "Drawing", image: "/images/drawing-3.jpg" },
  { title: "Drawing 4", category: "Drawing", image: "/images/drawing-4.jpg" },
  { title: "Drawing 5", category: "Drawing", image: "/images/drawing-5.jpg" },
  { title: "Drawing 6", category: "Drawing", image: "/images/drawing-6.jpg" },
  { title: "Drawing 7", category: "Drawing", image: "/images/drawing-7.jpg" },
  { title: "Drawing 8", category: "Drawing", image: "/images/drawing-8.jpg" },
];

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please fill out all fields.");
      setSent(false);
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email.");
      setSent(false);
      return;
    }

    setError("");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full size artwork"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}

      <nav className="sticky top-0 z-40 bg-black/90 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="font-bold text-xl">
            Michael Pereira
          </a>

          <div className="flex gap-5 text-sm text-gray-300">
            <a href="#home" className="hover:text-purple-400">Home</a>
            <a href="#about" className="hover:text-purple-400">About</a>
            <a href="#work" className="hover:text-purple-400">Work</a>
            <a href="#contact" className="hover:text-purple-400">Contact</a>
          </div>
        </div>
      </nav>

      <main className="px-6 py-12">
        <section id="home" className="max-w-4xl mx-auto mb-20 text-center pt-10">
          <h1 className="text-5xl font-bold mb-4">Michael Pereira</h1>
          <p className="text-lg text-gray-300">
            I create drawings, logos, and digital designs.
          </p>
        </section>

        <section id="about" className="max-w-4xl mx-auto mb-20 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-gray-300 leading-7">
            I’m a Digital Media student at UCF focused on graphic design,
            illustration, and branding. I like creating clean, bold visuals that
            stand out. This portfolio shows my logo designs, drawings, and digital
            design work.
          </p>
        </section>

        <section id="work" className="max-w-6xl mx-auto mb-20 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-8 text-center">My Work</h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedImage(project.image)}
                className="bg-zinc-900 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover bg-zinc-800"
                />

                <div className="p-4">
                  <p className="text-sm text-purple-400 mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-bold">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="max-w-4xl mx-auto mb-20 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-4 text-center">Contact</h2>
          <p className="text-gray-300 mb-8 text-center">
            Send me a message or connect with me online.
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-zinc-900 rounded-xl p-6 max-w-2xl mx-auto"
          >
            {error && <p className="text-red-400 mb-4">{error}</p>}
            {sent && <p className="text-green-400 mb-4">Message sent successfully!</p>}

            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full mb-4 p-3 rounded bg-black border border-zinc-700"
            />

            <input
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full mb-4 p-3 rounded bg-black border border-zinc-700"
            />

            <textarea
              placeholder="Your message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full mb-4 p-3 rounded bg-black border border-zinc-700 h-32"
            />

            <button className="w-full bg-purple-600 hover:bg-purple-500 transition p-3 rounded font-bold">
              Send Message
            </button>
          </form>

          <div className="flex justify-center gap-6 mt-8 text-gray-300">
            <a href="mailto:your@email.com" className="hover:text-purple-400">
              Email
            </a>
            <a href="#" className="hover:text-purple-400">
              GitHub
            </a>
            <a href="#" className="hover:text-purple-400">
              LinkedIn
            </a>
            <a href="#" className="hover:text-purple-400">
              Instagram
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-gray-400">
        <p>© 2026 Michael Pereira. Built with React.</p>
      </footer>
    </div>
  );
}