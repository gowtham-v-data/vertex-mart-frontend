import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-800 via-purple-700 to-pink-600 text-white pt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold mb-4">Vertex Mart</h2>
            <p className="text-gray-200">
              Your one-stop solution for all essentials. Discover amazing offers, plans, and services tailored just for you.
            </p>
            <div className="flex mt-4 space-x-4">
              <a href="#" className="hover:text-gray-300 transition"><FaFacebookF /></a>
              <a href="#" className="hover:text-gray-300 transition"><FaTwitter /></a>
              <a href="#" className="hover:text-gray-300 transition"><FaInstagram /></a>
              <a href="#" className="hover:text-gray-300 transition"><FaLinkedinIn /></a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-200">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Services</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-200">
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition">Support</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Subscribe</h3>
            <p className="text-gray-200 mb-4">Get the latest updates and exclusive offers delivered to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-md text-black flex-1 focus:outline-none"
              />
              <button className="px-4 py-2 bg-white text-black font-semibold rounded-md hover:bg-gray-200 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-300 text-sm">
          &copy; {new Date().getFullYear()} Vertex Mart. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
