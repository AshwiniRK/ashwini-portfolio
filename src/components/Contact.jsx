
function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 py-20 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-4">
          Contact <span className="text-blue-400">Me</span>
        </h2>

        <p className="text-slate-400 mb-10">
          Interested in working together?
          Let's connect!
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

          <h3 className="text-2xl font-semibold mb-4">
            Let's build something great.
          </h3>

          <p className="text-slate-400 mb-8">
            Open to Full Stack Developer and
            Node.js Backend Developer opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            {/* Email */}
            <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=sweashwinik358@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
                >
                Email Me
                </a>

            {/* GitHub */}
            <a
              href="https://github.com/AshwiniRK"
              target="_blank"
              rel="noreferrer"
              className="border border-slate-600 hover:border-blue-400 px-6 py-3 rounded-lg"
            >
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ashwini-k-02546b163/"
              target="_blank"
              rel="noreferrer"
              className="border border-slate-600 hover:border-blue-400 px-6 py-3 rounded-lg"
            >
              LinkedIn
            </a>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
