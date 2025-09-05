import { Link } from "react-router-dom";
import { useCart } from "../context/cartContext";
export default function Home() {
  const featuredProducts = [
    { id: 1, name: "Mangues fraîches", price: 1500, image: "/src/assets/mangue.jpg" },
    { id: 2, name: "Bananes bio", price: 1000, image: "/src/assets/banane1.jpg" },
    { id: 3, name: "Avocat", price: 1200, image: "/src/assets/avocat1.jpg" },
    { id: 4, name: "lacaux", price: 800, image: "/src/assets/Belaba2.jpg" },
    { id: 5, name: "depot", price: 900, image: "/src/assets/avocat3.jpg" },
    { id: 6, name: "nos marchés", price: 1300, image: "/src/assets/Belaba3.jpg" },
    { id: 7, name: "Pomme ", price: 1400, image: "/src/assets/pomme1.jpeg" },
    { id: 8, name: "oignon et les oeufs", price: 1100, image: "/src/assets/produit1.jpg" },
    { id: 9, name: "Produits locaux", price: 950, image: "/src/assets/produit2.jpg" },
    { id: 10, name: "divers produits", price: 700, image: "/src/assets/produit3.jpg" },
    { id: 11, name: "banane et avocat", price: 1200, image: "/src/assets/mangue et avocat1.jpg" },
    { id: 12, name: "ananas", price: 1600, image: "/src/assets/ananas1.jpg" },
    { id: 13, name: "cool", price: 850, image: "/src/assets/très cool.jpeg" },
    { id: 14, name: "les vrais avocats", price: 600, image: "/src/assets/avocat2.jpg" },
    { id: 15, name: "le depot", price: 1300, image: "/src/assets/WhatsApp Image 2025-08-05 at 12.07.27.jpeg" },
    { id: 16, name: "Banane et avocat", price: 1700, image: "/src/assets/WhatsApp Image 2025-08-05 at 12.08.05.jpeg" },
  ];

  return (
    <div className="space-y-16">

      {/* Section Héros */}
      <section className="text-center py-16 bg-green-50 rounded-lg mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-black-700 mb-4">
          Bienvenue sur 🍎 Froshop
        </h1>
        <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
          Achetez vos fruits et légumes frais en ligne et faites-vous livrer directement chez vous !
        </p>
        <Link
          to="/products"
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg shadow font-medium transition"
        >
          Voir tous nos produits
        </Link>
      </section>

      {/* Catégories */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-8 text-center">Catégories Populaires</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-6 border  bg-stone-500 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🥭 Fruits</h3>
            <p>Découvrez des fruits de saison, juteux et savoureux.</p>
          </div>
          <div className="p-6 border  bg-stone-500 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🥬 Légumes</h3>
            <p>Des légumes frais et bio directement du producteur.</p>
          </div>
          <div className="p-6 border  bg-stone-500 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🔥 Promotions</h3>
            <p>Profitez de nos meilleures réductions de la semaine.</p>
          </div>
        </div>
      </section>

      {/* Produits phares */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-6 text-center">Produits en Vedette</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((p) => (
            <div
              key={p.id}
              className="border rounded-lg p-4 text-center shadow hover:shadow-lg transition"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-40 object-cover mb-3 rounded"
              />
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-green-700 font-bold">{p.price} FCFA</p>
              <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Bannière Promo */}
      <section className="bg-yellow-100 text-center py-6 rounded-lg shadow mb-10">
        <h2 className="text-xl font-bold text-yellow-800 mb-2">
          🚚 Livraison Gratuite
        </h2>
        <p>Pour toute commande supérieure à 10 000 FCFA, la livraison est offerte !</p>
      </section>

      {/* Call to Action */}
      <div className="text-center mb-16">
        <Link
          to="/products"
          className="bg-green-700 text-white px-8 py-4 rounded-lg font-bold shadow hover:bg-green-800 transition"
        >
          Explorer le Catalogue Complet →
        </Link>
      </div>

    </div>
  );
}
