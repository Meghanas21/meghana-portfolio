function Certifications() {
  const certifications = [
    {
      title: "Python Full Stack",
      organization: "Dhee Coding Lab",
      status: "Ongoing",
    },
    {
      title: "Generative AI Training Program",
      organization: "EduNet Foundation (Skills4Future)",
      status: "Completed",
    },
    {
      title: "Python Essentials",
      organization: "Cisco Networking Academy",
      status: "Completed",
    },
  ];

  return (
    <section
      id="certifications"
      className="bg-black text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-16">
          <p className="text-cyan-400 font-medium mb-3">
            Learning & development
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Certifications
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {certifications.map((certificate) => (
            <div
              key={certificate.title}
              className="group p-7 rounded-2xl
                         border border-white/10
                         bg-white/[0.03]
                         hover:border-cyan-400/40
                         transition-all duration-300"
            >

              <div className="w-12 h-12 rounded-xl
                              bg-cyan-400/10
                              border border-cyan-400/20
                              flex items-center justify-center
                              text-cyan-400 text-xl font-bold">
                ✓
              </div>

              <h3 className="text-xl font-bold mt-6">
                {certificate.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {certificate.organization}
              </p>

              <span className="inline-block mt-5 px-3 py-1
                               rounded-full text-sm
                               bg-white/5
                               text-gray-300
                               border border-white/10">
                {certificate.status}
              </span>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;