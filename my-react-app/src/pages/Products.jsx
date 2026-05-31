import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";


function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setloading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
        setloading(false);
      })
      .catch((error) => {
        console.log(error);
        setloading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-20 text-xl">
        Loading Products...
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-8">Products</h1>

        <select
          className="w-full p-3 border rounded-lg mb-4"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelry</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>

        <input
          type="text"
          placeholder="Search products..."
          className="w-full p-3 border rounded-lg mb-6"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products
            .filter(
              (product) =>
                (category === "all" || product.category === category) &&
                product.title
                  .toLowerCase()
                  .includes(search.toLowerCase())
            )
            .map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={`/products/${product.id}`}
                  className="block border rounded-lg p-4 shadow-lg hover:shadow-2xl transition duration-300"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-40 mx-auto object-contain"
                  />

                  <h2 className="mt-4 font-semibold text-sm">
                    {product.title}
                  </h2>

                  <p className="text-green-600 font-bold mt-2">
                    ${product.price}
                  </p>
                </Link>
              </motion.div>
            ))}
        </div>
      </div>
    </>
  );
}

export default Products;