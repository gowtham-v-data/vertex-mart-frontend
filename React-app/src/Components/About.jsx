import React from "react";
import heroImage from "../assets/heroimage.png"; 
import feature1 from "../assets/feauter1.png";
import feature2 from "../assets/feauter2.png";
import feature3 from "../assets/feauter3.png";

const AboutPage = () => {
  return (
    <div className="bg-gray-50">

      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-24 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Welcome to Vertex Mart
            </h1>
            <p className="text-lg sm:text-xl mb-6">
              Vertex Mart is your one-stop hub for innovative solutions, amazing offers, and seamless services designed to empower individuals and businesses alike.
            </p>
            <a href="#mission" className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-lg hover:shadow-xl transition">
              Learn More
            </a>
          </div>
          <div className="flex-1">
            <img src={heroImage} alt="Vertex Mart Office" className="rounded-xl shadow-xl" />
          </div>
        </div>
      </section>


      <section id="mission" className="py-20 px-6 sm:px-12 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">
            Our Mission & Vision
          </h2>
          <p className="text-gray-600 sm:text-lg">
            At Vertex Mart, our mission is to provide seamless solutions that simplify your daily life. We envision a world where accessibility, efficiency, and innovation come together to empower everyone.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-gray-100 p-6 rounded-2xl text-center hover:shadow-lg transition">
            <img src={feature1} alt="Innovation" className="mx-auto mb-4 w-20 h-20" />
            <h3 className="font-semibold text-xl mb-2 text-gray-800">Innovation</h3>
            <p className="text-gray-600">We continuously innovate to provide the best experience and solutions for our users.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl text-center hover:shadow-lg transition">
            <img src={feature2} alt="Trust" className="mx-auto mb-4 w-20 h-20" />
            <h3 className="font-semibold text-xl mb-2 text-gray-800">Trust</h3>
            <p className="text-gray-600">We build trust with our customers through transparency, reliability, and excellence.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl text-center hover:shadow-lg transition">
            <img src={feature3} alt="Support" className="mx-auto mb-4 w-20 h-20" />
            <h3 className="font-semibold text-xl mb-2 text-gray-800">Support</h3>
            <p className="text-gray-600">Our team is dedicated to providing responsive and helpful support whenever you need it.</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 sm:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">Meet Our Team</h2>
          <p className="text-gray-600 sm:text-lg">A passionate group of innovators dedicated to making Vertex Mart exceptional.</p>
        </div>
        <div className="flex flex-row justify-around items-center">
          <div className="text-center">
            <img src="https://i.pravatar.cc/150?img=1" alt="Team Member" className="rounded-full mx-auto mb-4 w-32 h-32 object-cover" />
            <h3 className="font-semibold text-lg text-gray-800">Alice Johnson</h3>
            <p className="text-gray-500">CEO</p>
          </div>
          <div className="text-center">
            <img src="https://i.pravatar.cc/150?img=2" alt="Team Member" className="rounded-full mx-auto mb-4 w-32 h-32 object-cover" />
            <h3 className="font-semibold text-lg text-gray-800">Michael Smith</h3>
            <p className="text-gray-500">CTO</p>
          </div>
          <div className="text-center">
            <img src="https://i.pravatar.cc/150?img=3" alt="Team Member" className="rounded-full mx-auto mb-4 w-32 h-32 object-cover" />
            <h3 className="font-semibold text-lg text-gray-800">Sofia Lee</h3>
            <p className="text-gray-500">Marketing</p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 text-center text-white rounded-tl-3xl rounded-tr-3xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Join Vertex Mart Today!</h2>
        <p className="mb-6 text-gray-200">Discover the future of seamless solutions and exclusive offers.</p>
        <a href="#" className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:shadow-lg transition">
          Get Started
        </a>
      </section>
    </div>
  );
};

export default AboutPage;
