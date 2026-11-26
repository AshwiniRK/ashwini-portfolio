
const projects = [
  {
    title: "Meditech Robotics Monitoring",
    description:
      "Developed features for a robotics monitoring application involving telemetry, robot performance tracking and operational monitoring.",
    technologies: ["React", "Node.js", "MongoDB", "Docker"],
    type: "Professional Experience"
  },
  {
    title: "ERP Management System",
    description:
      "Worked on an ERP application covering purchase, sales, finance and HR modules, deployed for multiple customers.",
    technologies: ["PHP", "MySQL"],
    type: "Professional Experience"
  },
  {
    title: "Shopify Hydrogen Storefront",
    description:
      "Developed an e-commerce storefront using React, Shopify Hydrogen, GraphQL and Tailwind CSS.",
    technologies: ["React", "GraphQL", "Tailwind CSS"],
    type: "Professional Experience"
  },
  {
    title: "MERN User Management System",
    description:
      "A personal project to demonstrate CRUD operations, authentication, authorization and user management.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    type: "Personal Project"
  }
]

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          My <span className="text-blue-400">Projects</span>
        </h2>

        <p className="text-slate-400 text-center mb-12">
          Projects and applications I have worked on
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 border border-slate-700 p-7 rounded-xl hover:border-blue-500 transition duration-300"
            >

              <span className="text-blue-400 text-sm font-semibold">
                {project.type}
              </span>

              <h3 className="text-xl font-bold mt-3 mb-4">
                {project.title}
              </h3>

              <p className="text-slate-400 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">

                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="bg-slate-700 text-blue-300 px-3 py-2 rounded-lg text-sm"
                  >
                    {technology}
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

export default Projects
