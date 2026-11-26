
function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center bg-slate-950"
    >
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>   

          <p className="text-blue-400 font-semibold mb-4">
            Hello, I'm Ashwini
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Full Stack
            <span className="text-blue-400"> Developer</span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            I have 6+ years of software development experience.
            I build scalable web applications and REST APIs
            using React, Node.js, Express and MongoDB.
          </p>

          <div className="flex flex-wrap gap-4">

            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-slate-600 hover:border-blue-400 px-6 py-3 rounded-lg font-semibold"
            >
              Contact Me
            </a>
            <a
                href="/Ashwini_Karthikeyan_Resume_MERN.pdf"
                download="Ashwini_Karthikeyan_Resume.pdf"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold inline-block"
                >
                Download Resume
                </a>

          </div>

        </div>

        {/* Right Content */}
        <div className="flex justify-center">

          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-blue-500 flex items-center justify-center bg-slate-900">

            <span className="text-8xl font-bold text-blue-400">
              A
            </span>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
