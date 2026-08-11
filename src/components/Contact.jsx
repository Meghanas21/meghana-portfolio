function Contact() {
  return (
    <section
      id="contact"
      className="bg-gray-950 text-white py-24"
    >
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center">

          <p className="text-cyan-400 font-medium mb-3">
            Get in touch
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Let's build something
            <span className="text-cyan-400"> together.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-7">
            I'm looking for an entry-level Software Developer
            opportunity where I can apply my technical skills,
            learn continuously, and contribute to real-world
            software projects.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <a
              href="mailto:meghanasnc@gmail.com"
              className="px-6 py-3 rounded-lg
                         bg-cyan-400 text-black
                         font-semibold
                         hover:bg-cyan-300
                         transition"
            >
              Email Me
            </a>

            <a
              href="https://github.com/Meghanas21"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg
                         border border-white/10
                         hover:border-cyan-400
                         hover:text-cyan-400
                         transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/meghana-s-gowda-653557277"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg
                         border border-white/10
                         hover:border-cyan-400
                         hover:text-cyan-400
                         transition">
              LinkedIn
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;