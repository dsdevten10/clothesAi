import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";


export default function Dashboard() {
  const [clothes, setClothes] = useState([]);
    const { token } = useContext(AuthContext); // ⬅ Leggo il token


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

  // AGGIORNO ITEM.ITEMS 
function increaseItem(id) {
  setClothes(prev =>
    prev.map(item =>
      item.id === id ? { ...item, items: item.items + 1 } : item
    )
  );
}

function decreaseItem(id) {
  setClothes(prev =>
    prev.map(item =>
      item.id === id ? { ...item, items: Math.max(0, item.items - 1) } : item
    )
  );
}

// UPDATE DB
async function updateItem(id, items) {
  try {
    const res = await fetch(`http://localhost:8080/api/clothes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ items }),
    });

    const data = await res.json();
    console.log("Updated:", data);
    alert("Database aggiornato!");
  } catch (error) {
    console.error("Errore update:", error);
  }
}

  return (
    <div className="min-h-screen bg-gray-100 p-8 pt-24">
      <h1 className="text-4xl font-bold mb-10 text-center">Welcome to your Dashboard</h1>
      <h2 className="font-bold mb-10 text-center">Change your Database below</h2>

 {/* 🔴 ADDED TABLE SHOWING DATABASE */}
      <div className="w-3/4 mx-auto mb-12 rounded-xl shadow bg-gray-200 p-4"> {/* 🔴 centered + 75% width */}
        <table className="w-full text-center">
          <thead className="bg-gray-300 rounded-xl">
            <tr>
              <th className="p-3 font-semibold">ID</th>
              <th className="p-3 font-semibold">Name</th>
              <th className="p-3 font-semibold">Price</th>
              <th className="p-3 font-semibold">Items</th>
            </tr>
          </thead>

          <tbody>
            {clothes.map((item) => (
              <tr key={item.id} className="border-b border-gray-400">
                <td className="p-2">{item.id}</td>
                <td className="p-2 capitalize">{item.name}</td>
                <td className="p-2">${item.price}</td>
                <td className="p-2">{item.items}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* 🔴 END ADDED TABLE */}




      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {clothes.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-2xl shadow-md border transform transition-all duration-300 hover:-translate-y-2 w-full max-w-xs mx-auto flex flex-col items-center text-center"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-36 object-contain rounded-xl mb-3"
            />
<p className="w-12 h-12 flex items-center justify-center text-xl font-bold border-2 border-black rounded-full">
  {item.items}
</p>
            <h2 className="text-lg font-semibold capitalize">{item.name}</h2>
            <p className="text-gray-700 text-md">${item.price}</p>

            {/* Buttons */}
            <div className="mt-3 flex gap-3">
              <button onClick={() => increaseItem(item.id)} className="px-4 py-2 rounded-xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition">
                +
              </button>
              <button onClick={() => decreaseItem(item.id)} className="px-4 py-2 rounded-xl bg-black text-white font-bold hover:bg-gray-800 transition">
                -
              </button>
            </div>
            <button
            onClick={()=> updateItem(item.id, item.items)}
           className="w-full mt-4 py-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition"
                  >
               UPDATE DB
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
