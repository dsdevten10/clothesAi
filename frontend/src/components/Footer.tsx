import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-gray-200 py-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* LEFT - BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-orange-600">CLOTHESAI</h2>
          <p className="text-sm mt-2 text-gray-400">
            Tradition • Excellence • Passion  
          </p>
          <p className="text-xs text-gray-500 mt-6">
            © 2025 All Rights Reserved
          </p>
        </div>

        {/* CENTER - CONTACT INFO */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-gray-300">
            <li>📞 +44 7307718731</li>
            <li>📧 info@clothesAI.com</li>
            <li>📍 London, UK</li>
          </ul>
        </div>

        {/* RIGHT - SOCIAL LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>

          <div className="flex items-center gap-4 mt-3">

            {/* YouTube */}
            <a
              href="https://www.youtube.com"
              target="_blank"
              className="text-gray-300 hover:text-red-600 text-3xl transition"
            >
              ▶️
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com"
              target="_blank"
              className="text-gray-300 hover:text-pink-500 text-3xl transition"
            >
              📸 
            </a>

            {/* Phone icon */}
            <a
              href="tel:+393481234567"
              className="text-gray-300 hover:text-green-400 text-3xl transition"
            >
              📞
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
