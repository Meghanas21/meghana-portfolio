function Skills() {
  const skillGroups = [
    {
      title: "Languages",
      skills: ["Python", "SQL"],
    },
    {
      title: "Backend & APIs",
      skills: ["FastAPI", "Django", "REST APIs", "JWT Authentication"],
    },
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "Bootstrap", "React.js"],
    },
    {
      title: "Database",
      skills: ["MySQL", "SQLAlchemy"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
    },
    {
      title: "Core Concepts",
      skills: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-black text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-14">
          <p className="text-cyan-400 font-medium mb-3">
            What I work with
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl">
            Technologies and concepts I have worked with through
            academic projects, internships, and training.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="group p-6 rounded-2xl border border-white/10
                         bg-white/[0.03]
                         hover:border-cyan-400/50
                         hover:-translate-y-1
                         transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-5">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 text-sm rounded-lg
                               bg-white/5
                               text-gray-300
                               border border-white/10
                               group-hover:border-cyan-400/30
                               group-hover:text-cyan-300
                               transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;