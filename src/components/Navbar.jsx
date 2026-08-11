import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Education",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-white"
        >
          Meghana<span className="text-cyan-400">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-7">

          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              {link}
            </a>
          ))}

          <a
            href="https://github.com/Meghanas21"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/meghana-s-gowda-653557277"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            LinkedIn
          </a>

        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4 bg-black">

          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-cyan-400"
            >
              {link}
            </a>
          ))}

          <a
            href="https://github.com/Meghanas21"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-cyan-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/meghana-s-gowda-653557277"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-cyan-400"
          >
            LinkedIn
          </a>

        </div>
      )}
    </nav>
  );
}

export default Navbar;