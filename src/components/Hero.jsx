import { ArrowDown, Download } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 pt-20 relative z-10 w-full">

        <div className="max-w-3xl">

          <p className="text-cyan-400 text-lg mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Meghana S
            <span className="text-cyan-400">.</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold text-gray-300 mt-5">
            Computer Science Engineering Graduate
          </h2>

          <p className="text-gray-400 text-lg leading-8 mt-6 max-w-2xl">
            I build scalable full-stack web applications using Python, FastAPI, Django, React.js, MySQL, and REST APIs. Currently learning microservices architecture and scalable backend development.

          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-300 transition"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition flex items-center gap-2"
            >
              <Download size={18} />
              Download Resume
            </a>

          </div>

          <div className="flex gap-5 mt-8">

            <a
              href="https://github.com/Meghanas21"
              target="_blank"
              rel="noreferrer"
              className="p-3 border border-white/10 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/meghana-s-gowda-653557277"
              target="_blank"
              rel="noreferrer"
              className="p-3 border border-white/10 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              LinkedIn
            </a>

          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-cyan-400 transition"
        >
          <ArrowDown className="animate-bounce" />
        </a>

      </div>
    </section>
  );
}

export default Hero;