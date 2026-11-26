
function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-6 px-6">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        <h2 className="text-blue-400 font-bold text-xl">
          Ashwini.dev
        </h2>

        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Ashwini.
          All rights reserved.
        </p>

        <p className="text-slate-400 text-sm">
          Built with React & Tailwind CSS
        </p>

      </div>

    </footer>
  )
}

export default Footer
