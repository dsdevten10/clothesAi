import { useEffect, useState } from "react";

export default function Dashboard() {
  const [clothes, setClothes] = useState([]);

  // Fetch clothes from backend
  useEffect(() => {
    async function fetchClothes() {
      try {
        const res = await fetch("http://localhost:8080/api/clothes");
        const data = await res.json();
        setClothes(data);
      } catch (err) {
        console.error("Error fetching clothes:", err);
      }
    }
    fetchClothes();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-10 text-center">Welcome to the Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {clothes.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-2xl shadow-md border transform transition-all duration-300 hover:-translate-y-2 w-full max-w-xs mx-auto"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-36 object-cover rounded-xl mb-3"
            />

            <h2 className="text-lg font-semibold capitalize">{item.name}</h2>
            <p className="text-gray-700 text-md">${item.price}</p>

            {/* Buttons */}
            <div className="mt-3 flex gap-3">
              <button className="px-4 py-2 rounded-xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition">
                +
              </button>
              <button className="px-4 py-2 rounded-xl bg-black text-white font-bold hover:bg-gray-800 transition">
                -
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
