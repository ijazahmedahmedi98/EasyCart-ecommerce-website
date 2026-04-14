import { useContext } from "react";
import { products } from "../constants/products";
import { CartContext } from "../context/CartContext";
export const Products = () => {
  const {addToCart} = useContext(CartContext)
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 bg-gray-50">
      {products.map((item) => {
        return (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300 p-4 flex flex-col"
          >

            <img
              className="w-full h-48 object-cover rounded-xl"
              src={item.image}
              alt={item.title}
            />

            <h3 className="text-gray-900 font-semibold mt-3 line-clamp-2">
              {item.title}
            </h3>

            <h4 className="text-indigo-600 font-bold text-lg mt-1">
              ${item.price}
            </h4>

            <button onClick={() => addToCart(item)} className="mt-auto bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 cursor-pointer">
              Add to Cart
            </button>
          </div>
        );
      })}
    </div>
  );
};