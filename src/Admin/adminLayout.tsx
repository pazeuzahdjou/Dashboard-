import { Outlet, Link } from "react-router-dom"; 

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 text-xl font-bold border-b border-gray-700">
          Admin Panel
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <Link to="/admin" className="block p-2 hover:bg-gray-700 rounded">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin/products" className="block p-2 hover:bg-gray-700 rounded">
                Produits
              </Link>
            </li>
            <li>
              <Link to="/admin/orders" className="block p-2 hover:bg-gray-700 rounded">
                Commandes
              </Link>
            </li>
            <li>
              <Link to="/admin/users" className="block p-2 hover:bg-gray-700 rounded">
                Utilisateurs
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Contenu */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
