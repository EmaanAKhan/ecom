import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-white text-2xl font-extrabold tracking-wide">
          Elite Catalog
        </h1>
        <div className="space-x-6">
          <Link to="/" className="text-white hover:text-yellow-300 font-medium">
            Home
          </Link>
          <Link
            to="/wishlist"
            className="text-white hover:text-yellow-300 font-medium"
          >
            Wishlist
          </Link>
          <Link to="/cart" className="text-white hover:text-yellow-300 font-medium">
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
}
