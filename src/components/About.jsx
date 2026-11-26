
function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          About <span className="text-blue-400">Me</span>
        </h2>

        <p className="text-slate-400 text-center mb-12">
          Get to know my professional journey
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Full Stack Developer
            </h3>

            <p className="text-slate-400 leading-8 mb-5">
              I am a Full Stack Developer with 6+ years
              of software development experience.
              I have worked with PHP, MySQL and MERN
              stack technologies to develop web applications.
            </p>

            <p className="text-slate-400 leading-8 mb-5">
              My experience includes developing REST APIs,
              building responsive user interfaces,
              database management and integrating
              frontend and backend services.
            </p>

            <p className="text-slate-400 leading-8">
              I enjoy solving technical problems,
              learning new technologies and building
              scalable applications.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h3 className="text-3xl font-bold text-blue-400">
                6+
              </h3>
              <p className="text-slate-400 mt-2">
                Years Experience
              </p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h3 className="text-3xl font-bold text-blue-400">
                2+
              </h3>
              <p className="text-slate-400 mt-2">
                Years MERN
              </p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h3 className="text-3xl font-bold text-blue-400">
                4
              </h3>
              <p className="text-slate-400 mt-2">
                Years PHP
              </p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h3 className="text-3xl font-bold text-blue-400">
                API
              </h3>
              <p className="text-slate-400 mt-2">
                Backend Development
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
