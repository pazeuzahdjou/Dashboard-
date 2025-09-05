import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 mt-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* À propos */}
        <div>
          <h2 className="text-xl font-bold mb-4">🍎 E-Fruits</h2>
          <p className="text-gray-400">
            Achetez des fruits et légumes frais en ligne. Livraison rapide et service client fiable.
          </p>
        </div>

        {/* Liens rapides */}
        <div>
          <h2 className="text-xl font-bold mb-4">Liens rapides</h2>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white transition-colors">Produits</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">À propos</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white transition-colors">Panier</Link>
            </li>
          </ul>
        </div>

        {/* Réseaux sociaux */}
        <div>
          <h2 className="text-xl font-bold mb-4">Suivez-nous</h2>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" className="hover:text-white transition-colors">
              <Facebook size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" className="hover:text-white transition-colors">
              <Twitter size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" className="hover:text-white transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" className="hover:text-white transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Froshop. Tous droits réservés.
      </div>
    </footer>
  );
}
