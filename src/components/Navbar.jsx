
function Navbar() {
  return (
    <nav className="w-full border-b border-slate-800 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-blue-400">
          Ashwini.dev
        </h1>

        <div className="hidden md:flex items-center gap-8 text-slate-300">
          <a href="#home" className="hover:text-blue-400">Home</a>
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#skills" className="hover:text-blue-400">Skills</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>

        <a
          href="#contact"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white"
        >
          Hire Me
        </a>

      </div>
    </nav>
  )
}

export default Navbar
