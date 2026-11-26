
const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"]
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "PHP", "REST APIs", "GraphQL"]
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL"]
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "Docker", "Redis", "Jenkins"]
  }
]

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Technical <span className="text-blue-400">Skills</span>
        </h2>

        <p className="text-slate-400 text-center mb-12">
          Technologies I use to build applications
        </p>

        <div className="grid sm:grid-cols-2 gap-6">

          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
            >

              <h3 className="text-xl font-semibold text-blue-400 mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm"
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
  )
}

export default Skills
