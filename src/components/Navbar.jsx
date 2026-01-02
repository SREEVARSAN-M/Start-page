function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-white font-extrabold text-xl tracking-wide">
          Text
        </div>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a className="hover:text-white" href="#">Text</a>
          <a className="hover:text-white" href="#">Text</a>
          <a className="hover:text-white" href="#">Text</a>
          <a className="hover:text-white" href="#">Text</a>
          <a className="hover:text-white" href="#">Text</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
