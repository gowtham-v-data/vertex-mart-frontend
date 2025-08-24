import React from "react";
import image from "./../assets/image2.png"; // use your shopping mart photo

const Hero = () => {
  return (
    <div
      className="relative w-full h-[700px] bg-cover bg-center flex items-center justify-center mt-0"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to <span className="text-green-400">VertexMart</span>
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Your one-stop shopping destination for everything you need
        </p>
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition">
          🛒 Shop Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
