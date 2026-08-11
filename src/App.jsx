import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />

      <section id="about" className="min-h-screen bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-32">
          <h2 className="text-4xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl text-lg leading-8">
            Computer Science Engineering graduate skilled in Python,
            FastAPI, Django, MySQL, React.js, REST APIs, JWT Authentication,
            and SQLAlchemy. Strong foundation in Data Structures,
            Algorithms, Object-Oriented Programming, and software development.
          </p>
        </div>
      </section>
      <Skills/>
      <Experience/>
      <Projects/>
      <Education/>
      <Certifications/>
      <Contact/>
      <Footer/>
      
    </div>
  );
}

export default App;