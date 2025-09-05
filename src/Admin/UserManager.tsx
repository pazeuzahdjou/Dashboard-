export default function UserManager() {
  const users = [
    { id: 1, name: "Jean", email: "jean@test.com" },
    { id: 2, name: "Marie", email: "marie@test.com" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Gestion des Utilisateurs</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Nom</th>
            <th className="p-2 border">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="p-2 border">{u.id}</td>
              <td className="p-2 border">{u.name}</td>
              <td className="p-2 border">{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
