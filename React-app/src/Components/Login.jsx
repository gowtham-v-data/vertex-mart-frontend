// Login.jsx
import React from "react";
import '../Components/login.css'
import loginHero from "../assets/footer_man.pang.png"; // optional background image

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-2xl overflow-hidden max-w-3xl w-full">
        
        <div className="hidden md:block md:w-1/2 relative">
          <img
            src={loginHero}
            alt="Vertex Mart Login"
            className="w-[650px] h-[600px]  mt-20 ml-20 login"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-30"></div>
        </div>

        <div className="w-full md:w-1/2 p-10 sm:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome Back!</h2>
          <p className="text-gray-500 mb-8">
            Sign in to your Vertex Mart account to continue.
          </p>

          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>

            <div className="flex justify-between items-center text-sm text-gray-500">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="h-4 w-4 accent-green-500" />
                <span>Remember Me</span>
              </label>
              <a href="#" className="hover:text-green-600">Forgot Password?</a>
            </div>


            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Sign In
            </button>
          </form>

          <div className="flex items-center my-6">
            <hr className="flex-1 border-gray-300" />
            <span className="px-3 text-gray-400">or</span>
            <hr className="flex-1 border-gray-300" />
          </div>

          <p className="text-center text-gray-500">
            Don’t have an account?{" "}
            <a href="#" className="text-green-600 font-semibold hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
