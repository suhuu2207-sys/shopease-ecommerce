import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  console.log("Product ID:", id);
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    console.log("Fetching product:", id);
  
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        console.log(res.data);
        setProduct(res.data);
      })
      .catch((err) => {
        console.log("API Error:", err);
      });
  }, [id]);

  console.log("ID:", id);
console.log("Product:", product);

if (!product) {
  return <h1>Loading...</h1>;
}

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto p-8">
        <div className="grid md:grid-cols-2 gap-10">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 mx-auto object-contain"
          />

          <div>
            <h1 className="text-3xl font-bold">
              {product.title}
            </h1>

            <p className="text-2xl text-green-600 mt-4">
              ${product.price}
            </p>
            <button
            onClick={() => addToCart(product)}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Add to Cart
            </button>


            <p className="mt-6 text-gray-600">
              {product.description}
            </p>

            
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;