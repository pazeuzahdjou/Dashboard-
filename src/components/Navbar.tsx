import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-lime-900 text-white py-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🍎 Froshop
        </Link>
        <ul className="flex space-x-6">
          <li>
            <Link to="/" className="hover:text-yellow-300 transition-colors">
              Accueil
            </Link>
          </li>
          <li>
            <Link to="/products" className="hover:text-yellow-300 transition-colors">
             Produc
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-yellow-300 transition-colors">
              À propos
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-yellow-300 transition-colors">
              Contact
            </Link>
          </li>
          <li>
            <Link to="/cart" className="hover:text-yellow-300 transition-colors">
              Panier
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
