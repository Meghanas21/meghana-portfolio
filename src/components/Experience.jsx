function Experience() {
  const experiences = [
    {
      role: "Frontend Developer Intern",
      company: "KUN Solutions",
      description:
        "Developed responsive web pages using HTML, CSS, JavaScript, and Bootstrap. Collaborated with the development team to enhance user interface design and responsiveness.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    },
    {
      role: "Python Full-Stack Development Trainee",
      company: "Dhee Coding Lab",
      description:
        "Developed web applications using Python, FastAPI, Django, MySQL, HTML, CSS, JavaScript, and React.js. Built RESTful APIs and gained hands-on experience in full-stack application development.",
      technologies: [
        "Python",
        "FastAPI",
        "Django",
        "MySQL",
        "React.js",
        "REST APIs",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="bg-black text-white py-24"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-cyan-400 font-medium mb-3">
            My journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Experience
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl">
            My practical experience through internships and
            full-stack development training.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-3 top-0 bottom-0 w-px bg-white/10" />

          <div className="space-y-12">

            {experiences.map((experience, index) => (
              <div
                key={experience.company}
                className="relative pl-12"
              >

                {/* Timeline Dot */}
                <div className="absolute left-0 top-2 w-7 h-7 rounded-full
                                bg-black border-2 border-cyan-400
                                flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                </div>

                {/* Card */}
                <div
                  className="p-7 rounded-2xl
                             border border-white/10
                             bg-white/[0.03]
                             hover:border-cyan-400/40
                             transition-all duration-300"
                >

                  <p className="text-cyan-400 text-sm font-medium mb-2">
                    0{index + 1}
                  </p>

                  <h3 className="text-2xl font-bold">
                    {experience.role}
                  </h3>

                  <h4 className="text-lg text-gray-300 mt-2">
                    {experience.company}
                  </h4>

                  <p className="text-gray-400 leading-7 mt-5">
                    {experience.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="px-3 py-1.5 text-sm rounded-full
                                   bg-white/5
                                   border border-white/10
                                   text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;