export default function About() {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-10">
      {/* Titre */}
      <h1 className="text-4xl font-extrabold mb-6 text-center text-green-700">
        À propos de 🍎 Froshop
      </h1>

      {/* Introduction */}
      <p className="text-gray-700 mb-6 leading-relaxed text-center text-lg">
        Chez <span className="font-semibold">Froshop</span>, nous croyons que la santé commence par ce que nous mangeons. 
        Notre mission est de rendre accessibles à tous des fruits et légumes frais, cultivés localement et livrés directement chez vous.
      </p>

      {/* Nos valeurs et livraison */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-50 p-6 rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">🌍 Nos valeurs</h2>
          <p>
            Nous soutenons les producteurs locaux et encourageons une consommation saine et respectueuse de l’environnement.
            Chaque produit que nous proposons est sélectionné avec soin pour sa qualité et sa fraîcheur.
          </p>
        </div>
        <div className="bg-green-50 p-6 rounded shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">🚚 Livraison rapide</h2>
          <p>
            Commandez en quelques clics et recevez vos produits directement à domicile sous 24 à 48h. 
            Nous garantissons un emballage sûr pour que vos fruits et légumes arrivent intacts.
          </p>
        </div>
      </div>

      {/* Notre histoire */}
      <section className="bg-green-100 p-6 rounded shadow hover:shadow-lg transition">
        <h2 className="text-2xl font-bold mb-3 text-green-800">📖 Notre histoire</h2>
        <p className="text-gray-700 leading-relaxed">
          Fondée en 2025, <span className="font-semibold">Froshop</span> est née de la volonté de connecter directement les producteurs locaux avec les consommateurs. 
          Nous avons commencé avec une petite sélection de fruits et légumes, et aujourd’hui nous proposons une large gamme de produits frais et bio pour toute la famille.
        </p>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-green-50 p-4 rounded shadow hover:shadow-lg transition text-center">
          <h3 className="text-lg font-semibold mb-2">Qualité</h3>
          <p>Tous nos produits sont sélectionnés pour leur fraîcheur et leur goût exceptionnel.</p>
        </div>
        <div className="bg-green-50 p-4 rounded shadow hover:shadow-lg transition text-center">
          <h3 className="text-lg font-semibold mb-2">Service client</h3>
          <p>Notre équipe est toujours prête à vous assister et répondre à toutes vos questions.</p>
        </div>
        <div className="bg-green-50 p-4 rounded shadow hover:shadow-lg transition text-center">
          <h3 className="text-lg font-semibold mb-2">Engagement local</h3>
          <p>Nous travaillons uniquement avec des producteurs locaux pour soutenir l’économie et réduire notre empreinte carbone.</p>
        </div>
      </section>

      {/* Appel à l'action */}
      <div className="text-center mt-8">
        <a 
          href="/products" 
          className="bg-green-700 text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-green-800 transition"
        >
          Découvrir nos produits 🍎
        </a>
      </div>
    </div>
  );
}
