function Education() {
  const education = [
    {
      degree: "B.E in Computer Science & Engineering",
      institution: "ACS College of Engineering",
      year: "2022 – 2026",
      score: "CGPA — 9.0",
    },
    {
      degree: "Pre-University",
      institution: "MESKK PU College",
      year: "2021",
      score: "CGPA — 9.8",
    },
    {
      degree: "SSLC — 10th Standard",
      institution: "VIP High School",
      year: "2019",
      score: "CGPA — 9.6",
    },
  ];

  return (
    <section
      id="education"
      className="bg-gray-950 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-16">
          <p className="text-cyan-400 font-medium mb-3">
            Academic background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Education
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((item) => (
            <div
              key={item.institution}
              className="p-7 rounded-2xl
                         border border-white/10
                         bg-white/[0.03]
                         hover:border-cyan-400/40
                         hover:-translate-y-1
                         transition-all duration-300"
            >
              <p className="text-cyan-400 text-sm font-medium">
                {item.year}
              </p>

              <h3 className="text-xl font-bold mt-4">
                {item.degree}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.institution}
              </p>

              <p className="text-gray-300 mt-6 font-medium">
                {item.score}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;