export default function OrderManager() {
  const orders = [
    { id: 1, user: "Jean", total: 2000, status: "Livré" },
    { id: 2, user: "Marie", total: 3500, status: "En cours" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Gestion des Commandes</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Utilisateur</th>
            <th className="p-2 border">Total</th>
            <th className="p-2 border">Statut</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td className="p-2 border">{o.id}</td>
              <td className="p-2 border">{o.user}</td>
              <td className="p-2 border">{o.total} FCFA</td>
              <td className="p-2 border">{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
