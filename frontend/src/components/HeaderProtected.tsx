import { Link } from "react-router-dom";

export default function HeaderProtected() {
  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide text-pink-700"
          aria-label="company-Logo"
        >
          CLOTHES<span className="text-gray-800">AI</span>
        </Link>

        {/* NAVBAR */}
        <nav className="hidden md:flex items-center gap-8 text-lg font-medium">
          <Link to="/" className="hover:text-pink-600 transition">Home</Link>
          <Link to="/philosophy" className="hover:text-pink-600 transition">Philosophy</Link>
          <Link to="/clothes" className="hover:text-pink-600 transition">Clothes</Link>
        </nav>

        {/* AVATAR + LOGOUT */}
        <div className="flex items-center gap-4">

          {/* Avatar circolare pink */}
          <div className="w-10 h-10 rounded-full bg-pink-500 border border-pink-600 shadow-sm cursor-pointer" />

          {/* Logout as Link */}
          <Link
            to="/"
            className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition"
          >
            Logout
          </Link>

        </div>

      </div>
    </header>
  );
}
