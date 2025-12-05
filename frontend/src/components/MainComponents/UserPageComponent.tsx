import axios from "axios";
import { useEffect, useState } from "react";

declare namespace JSX {
  interface IntrinsicElements {
    'stripe-buy-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
  }
}

export default function UserPageComponent() {
  const [data, setData] = useState([]);
  //const [button, setButton] useState([]); 

  const fetchData = async () => {
    const response = await axios.get("http://localhost:8080/api/clothes");
    setData(response.data);
  };

  useEffect(() => {
    fetchData();
  }, []);



  return (
    <div className="mt-40 text-black px-6">
      <h1 className="text-4x1 font-bold text-center mb-12">
        WELCOME TO YOU PERSONAL AREA
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow transition p-4"
          >
            <img
              src={`${item.image}`}
              alt={item.name}
              className="w-full h-64 object-cover rounded-lg mb-4"
                  crossOrigin="anonymous"

            />
            <div className="flex items-center gap-3 mb-2">

  <h2 className="text-xl font-semibold">{item.name}</h2>
</div>

            <p className="text-gray-600 text-lg">£ {item.price.toFixed(2)}</p>


      <div className="w-full flex justify-center">
  <stripe-buy-button
    buy-button-id="buy_btn_1SakJdLymE2Lhw2LUlZpP9I8"
    publishable-key="pk_test_51SajyhLymE2Lhw2LNxK3ic8AsGOl2oo07PtaQHZICAO25AYoBWPMpeuZAn99EIzCcwjseO2toiPT3Towyz9KxMLl00wOH63iP3"
    class="w-full"
  >
  </stripe-buy-button>
</div>


          </div>
        ))}
      </div>
    </div>
  );
}
