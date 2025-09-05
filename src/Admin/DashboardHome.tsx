export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Tableau de bord</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white shadow rounded">
          <h2 className="text-xl font-semibold">Produits</h2>
          <p className="text-3xl font-bold mt-2">120</p>
        </div>
        <div className="p-6 bg-white shadow rounded">
          <h2 className="text-xl font-semibold">Commandes</h2>
          <p className="text-3xl font-bold mt-2">45</p>
        </div>
        <div className="p-6 bg-white shadow rounded">
          <h2 className="text-xl font-semibold">Utilisateurs</h2>
          <p className="text-3xl font-bold mt-2">300</p>
        </div>
      </div>
    </div>
  );
}
