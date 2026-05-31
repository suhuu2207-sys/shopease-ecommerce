import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl font-bold mb-6">
          Discover Amazing Products
        </h1>

        <p className="text-gray-600 text-xl max-w-2xl mb-8">
          Shop the latest products with a modern and seamless shopping experience.
        </p>

        <Link
          to="/products"
          className="bg-black text-white px-8 py-3 rounded-lg hover:scale-105 transition"
        >
          Shop Now
        </Link>
      </section>
    </>
  );
}

export default Home;