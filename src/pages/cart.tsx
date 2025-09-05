import { Link } from "react-router-dom";
import { useCart } from "../context/cartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🛒 Votre Panier</h1>
      {cart.length === 0 ? (
        <p className="text-gray-600">Votre panier est vide.</p>
      ) : (
        <div>
          {cart.map((item, i) => (
            <div key={i} className="flex justify-between items-center border-b py-3">
              <span>{item.name} - <strong>{item.price} FCFA</strong></span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:underline"
              >
                Retirer
              </button>
            </div>
          ))}
          <h2 className="text-xl font-bold mt-4">Total : {total} FCFA</h2>
          <Link
            to="/checkout"
            className="bg-green-600 text-white px-4 py-2 rounded mt-4 inline-block"
          >
            Passer la commande
          </Link>
        </div>
      )}
    </div>
  );
}
