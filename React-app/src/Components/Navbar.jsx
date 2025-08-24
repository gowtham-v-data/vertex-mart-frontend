import React, { useState } from "react";
import { IoMenu, IoClose } from "react-icons/io5";
import { Link } from "react-router-dom"; // import Link

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex justify-between items-center px-10 py-4 shadow-md bg-gray-100">
      <h1 className="text-green-600 font-bold text-2xl">VertexMart</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-10 font-medium text-gray-700">
        <li className="hover:text-green-600 cursor-pointer"><Link to="/">Home</Link></li>
        <li className="hover:text-green-600 cursor-pointer"><Link to="/about">About</Link></li>
        <li className="hover:text-green-600 cursor-pointer"><Link to="/contact">Contact</Link></li>
        <li className="hover:text-green-600 cursor-pointer"><Link to="/login">Login</Link></li>
        <li className="hover:text-green-600 cursor-pointer"><Link to="/signup">Signup</Link></li>
      </ul>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? (
          <IoClose size={28} className="cursor-pointer text-green-600" />
        ) : (
          <IoMenu size={28} className="cursor-pointer text-green-600" />
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[50%] bg-white shadow-md transition-transform duration-300 ease-in-out z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <IoClose size={28} className="cursor-pointer text-green-600" onClick={() => setMenuOpen(false)} />
        </div>

        <ul className="flex flex-col items-start p-8 space-y-6 font-medium text-gray-700">
          <li className="hover:text-green-600 hover:border-b-2 hover:border-green-600 cursor-pointer pb-1">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li className="hover:text-green-600 hover:border-b-2 hover:border-green-600 cursor-pointer pb-1">
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          </li>
          <li className="hover:text-green-600 hover:border-b-2 hover:border-green-600 cursor-pointer pb-1">
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </li>
          <li className="hover:text-green-600 hover:border-b-2 hover:border-green-600 cursor-pointer pb-1">
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
          </li>
          <li className="hover:text-green-600 hover:border-b-2 hover:border-green-600 cursor-pointer pb-1">
            <Link to="/signup" onClick={() => setMenuOpen(false)}>Signup</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
