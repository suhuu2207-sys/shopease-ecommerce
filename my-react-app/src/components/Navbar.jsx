import { Link } from "react-router-dom";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  
  return (
  

    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">ShopEase</h1>

        <div className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart ({cart.length})
          </Link>
        
          <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-xl"
>
          {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;