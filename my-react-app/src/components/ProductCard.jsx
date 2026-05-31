import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/Navbar";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-8">
          Products
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-4 shadow"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-48 mx-auto object-contain"
              />

              <h2 className="mt-4 font-semibold">
                {product.title}
              </h2>

              <p className="text-green-600 font-bold mt-2">
                ${product.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;