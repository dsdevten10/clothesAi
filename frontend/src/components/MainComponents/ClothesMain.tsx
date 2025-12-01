 const clothesList = [
  {
    id: 1,
    name: "T-Shirt",
    price: 19.99,
    image: "public/assets/pictures/tshirt.png"
  },
  {
    id: 2,
    name: "Shirt",
    price: 29.99,
    image: "public/assets/pictures/shirt.png"
  },
  {
    id: 3,
    name: "Trousers",
    price: 39.99,
    image: "public/assets/pictures/trousers.png"
  },
  {
    id: 4,
    name: "Denim",
    price: 44.99,
    image: "public/assets/pictures/denim.png"
  },
  {
    id: 5,
    name: "Jacket",
    price: 59.99,
    image: "public/assets/pictures/jacket.png"
  },
  {
    id: 6,
    name: "Hoodie",
    price: 34.99,
    image: "public/assets/pictures/hoodie.png"
  },
  {
    id: 7,
    name: "Shoes",
    price: 69.99,
    image: "public/assets/pictures/shoe.png"
  },
  {
    id: 8,
    name: "Accessories",
    price: 14.99,
    image: "public/assets/pictures/accessories.png"
  },
];


export default function ClothesMain(){

    return (
            <div className="mt-40 text-black px-6">
        
                <h1 className="text-4x1 font-bold text-center mb-12">
                    LIST CLOTHES FROM THE SERVER (STATIC FOR NOW)
                </h1>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
                        {clothesList.map(item => (
                            <div 
                            key={item.id}
                            className="bg-white rounded-xl shadow-md hover:shadow transition p-4"
                            >
                                <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-64 object-cover rounded-lg mb-4"
                                />
                            <h2 className="text-xl font-semibold">{item.name}</h2>
                            <p className="text-gray-600 text-lg">£ {item.price.toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
            </div>
    )
}