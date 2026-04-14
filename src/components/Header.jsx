import { BsCart3 } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate()
  return (
    <header className="flex items-center justify-between w-full h-16 px-8 bg-white shadow-sm border-b">

      <h1 className="text-2xl font-bold text-gray-900 cursor-pointer">
        Easy<span className="text-indigo-600">Cart</span>
      </h1>

   
      <div className="flex items-center flex-1  max-w-xl mx-6 bg-gray-50 border border-gray-300 rounded-full px-4 py-2">
        <CiSearch className="text-gray-500 text-xl" />
        <input
          type="search"
          placeholder="Search products..."
          className="w-full bg-transparent outline-none px-2 text-gray-700"
        />
      </div>

      <div className="relative cursor-pointer text-gray-700 hover:text-black transition">
        <BsCart3 className="text-2xl" onClick={() => navigate("/cart")}/>
      </div>

    </header>
  );
};