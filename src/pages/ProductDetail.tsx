import { useParams } from "react-router-dom";
import { useCart } from "../context/cartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  // Exemple de produits (à connecter plus tard avec une vraie API)
  const products = [
    { id: "1", name: "Mangues fraîches", price: 1500, description: "Des mangues sucrées, récoltées à maturité pour un goût unique.", image: "https://picsum.photos/400?random=21" },
    { id: "2", name: "Bananes bio", price: 1000, description: "Des bananes issues de l’agriculture biologique, riches en énergie.", image: "https://picsum.photos/400?random=22" },
    { id: "3", name: "Tomates rouges", price: 1200, description: "Tomates fraîches et juteuses, parfaites pour vos sauces et salades.", image: "https://picsum.photos/400?random=23" },
  ];

  const product = products.find((p) => p.id === id);

  if (!product) {
    return <p className="text-center text-red-600">Produit non trouvé.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover rounded shadow"
        />
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-green-700 text-2xl font-semibold mb-2">{product.price} FCFA</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <button
            onClick={() => addToCart(product)}
            className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
}
