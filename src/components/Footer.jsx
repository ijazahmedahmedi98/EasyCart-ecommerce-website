export const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Easy<span className="text-indigo-600">Cart</span>
          </h2>
          <p className="text-gray-600 mt-2">
            Your simple and smart online shopping experience.
          </p>
        </div>

        <div>
          <h3 className="text-gray-900 font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="cursor-pointer hover:text-indigo-600">Home</li>
            <li className="cursor-pointer hover:text-indigo-600">Products</li>
            <li className="cursor-pointer hover:text-indigo-600">Cart</li>
          </ul>
        </div>

        <div>
          <h3 className="text-gray-900 font-semibold mb-3">Contact</h3>
          <p className="text-gray-600">Email: support@easycart.com</p>
          <p className="text-gray-600">Phone: +92 300 1234567</p>
        </div>

      </div>


      <div className="text-center text-gray-500 text-sm py-4 border-t">
        © {new Date().getFullYear()} EasyCart. All rights reserved.
      </div>
    </footer>
  );
};