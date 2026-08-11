function Projects() {
  const projects = [
    {
      number: "01",
      title: "AI-Powered Employee Management System",
      description:
        "An employee management system built with FastAPI, React.js, MySQL, and SQLAlchemy, featuring JWT authentication and Role-Based Access Control.",
      technologies: [
        "FastAPI",
        "React.js",
        "MySQL",
        "SQLAlchemy",
        "JWT",
        "RBAC",
      ],
      features: [
        "Employee management",
        "Department management",
        "Attendance management",
        "Leave management",
        "CRUD operations",
        "Input validation",
      ],
      github:
        "https://github.com/Meghanas21/employee-management-system",
    },

    {
      number: "02",
      title: "Blockchain Secured Banking System",
      description:
        "A prototype banking system using blockchain concepts to demonstrate secure transaction processing.",
      technologies: [
        "Python",
        "Blockchain",
        "Transaction Processing",
      ],
      features: [
        "Transaction integrity",
        "Transaction transparency",
        "Blockchain principles",
        "Secure transaction processing",
      ],
      github:
        "https://github.com/Meghanas21/Secured-Banking-System-Using-Blockchain",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-gray-950 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-cyan-400 font-medium mb-3">
            What I've built
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl">
            A selection of projects that demonstrate my experience
            with backend development, frontend development,
            databases, authentication, and secure systems.
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-10">

          {projects.map((project) => (
            <div
              key={project.number}
              className="group relative overflow-hidden rounded-3xl
                         border border-white/10
                         bg-white/[0.03]
                         hover:border-cyan-400/40
                         transition-all duration-500"
            >

              {/* Number */}
              <div className="absolute top-6 right-8">
                <span className="text-6xl font-bold text-white/5">
                  {project.number}
                </span>
              </div>

              <div className="p-8 md:p-10">

                <div className="max-w-4xl">

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-7 mt-5 max-w-3xl">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="px-3 py-1.5 text-sm rounded-full
                                   bg-cyan-400/10
                                   text-cyan-300
                                   border border-cyan-400/20"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="grid sm:grid-cols-2 gap-3 mt-8">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-gray-400"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* GitHub */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 mt-8
                               px-5 py-3 rounded-lg
                               border border-white/10
                               hover:border-cyan-400
                               hover:text-cyan-400
                               transition"
                  >
                    View on GitHub →
                  </a>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;