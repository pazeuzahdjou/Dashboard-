import { useState } from "react";
import { useCart } from "../context/cartContext";

export default function ProductList() {
  const { addToCart } = useCart();

  const allProducts = [
    { id: 1, name: "Mangues fraîches", price: 1500, category: "fruits", image: "https://picsum.photos/200?random=11" },
    { id: 2, name: "Bananes bio", price: 1000, category: "fruits", image: "https://picsum.photos/200?random=12" },
    { id: 3, name: "Oranges douces", price: 2000, category: "fruits", image: "https://picsum.photos/200?random=13" },
    { id: 4, name: "Tomates rouges", price: 1200, category: "legumes", image: "https://picsum.photos/200?random=14" },
    { id: 5, name: "Carottes croquantes", price: 800, category: "legumes", image: "https://picsum.photos/200?random=15" },
    { id: 6, name: "Pommes de terre", price: 700, category: "legumes", image: "https://picsum.photos/200?random=16" },
    { id: 7, name: "Panier découverte", price: 5000, category: "promo", image: "https://picsum.photos/200?random=17" },
  ];

  const [category, setCategory] = useState("all");

  const filteredProducts =
    category === "all" ? allProducts : allProducts.filter((p) => p.category === category);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">🛒 Nos Produits</h1>

      {/* Filtres */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setCategory("all")}
          className={`px-4 py-2 rounded ${category === "all" ? "bg-green-600 text-white" : "bg-gray-200"}`}
        >
          Tous
        </button>
        <button
          onClick={() => setCategory("fruits")}
          className={`px-4 py-2 rounded ${category === "fruits" ? "bg-green-600 text-white" : "bg-gray-200"}`}
        >
          Fruits
        </button>
        <button
          onClick={() => setCategory("legumes")}
          className={`px-4 py-2 rounded ${category === "legumes" ? "bg-green-600 text-white" : "bg-gray-200"}`}
        >
          Légumes
        </button>
        <button
          onClick={() => setCategory("promo")}
          className={`px-4 py-2 rounded ${category === "promo" ? "bg-green-600 text-white" : "bg-gray-200"}`}
        >
          Promotions
        </button>
      </div>

      {/* Liste Produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow p-4 flex flex-col items-center hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover mb-3 rounded"
            />
            <h2 className="font-semibold text-lg">{product.name}</h2>
            <p className="text-green-700 font-bold">{product.price} FCFA</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
