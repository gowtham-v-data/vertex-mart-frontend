import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Items from "./Components/Items";
import ProductList from "./Components/Productlist"; 
import ScrollableImages from "./Components/scroll";
import Itemss from "./Components/Itemss";
import Offers from "./Components/Offers";
import Footer from "./Components/Footer";
import AboutPage from "./Components/About";
import LoginPage from "./Components/Login";
import SignupPage from "./Components/Signup";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <h1 className="font-bold mt-7 ml-2 text-2xl">Our Product</h1>
              <Items />
              <ProductList />
              <ScrollableImages />
              <h1 className="font-bold mt-7 ml-2 text-2xl">Stationarys</h1>
              <Itemss />
              <Offers />
            </>
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}
