import React from "react";
import pen from "../assets/pen.png";
import notebook from "../assets/notebook.png";
import marker from "../assets/marker.png";
import eraser from "../assets/eraser.png";
import ruler from "../assets/ruler.png";
import pencil from "../assets/pencile.png";
import highlighter from "../assets/highlighter.png";
import stapler from "../assets/stapler.png";
import glue from "../assets/glue.png";
import sharpener from "../assets/sharpener.png";

const stationeryProducts = [
  {
    title: "Ballpoint Pen",
    description: "Smooth writing pen, ideal for everyday use.",
    price: "$1.50",
    image: pen,
  },
  {
    title: "Notebook",
    description: "A5 notebook with 100 lined pages for school or office.",
    price: "$3.00",
    image: notebook,
  },
  {
    title: "Permanent Marker",
    description: "Bold black ink marker, perfect for labeling.",
    price: "$2.50",
    image: marker,
  },
  {
    title: "Eraser",
    description: "Soft eraser that removes pencil marks cleanly.",
    price: "$0.99",
    image: eraser,
  },
  {
    title: "Ruler",
    description: "30cm plastic ruler for precise measurements.",
    price: "$1.20",
    image: ruler,
  },
  {
    title: "Pencil",
    description: "Graphite pencil for sketching and writing.",
    price: "$0.75",
    image: pencil,
  },
  {
    title: "Highlighter",
    description: "Bright fluorescent highlighter to mark important text.",
    price: "$1.80",
    image: highlighter,
  },
  {
    title: "Stapler",
    description: "Compact stapler for office and school use.",
    price: "$4.50",
    image: stapler,
  },
  {
    title: "Glue Stick",
    description: "Non-toxic glue stick for paper and craft projects.",
    price: "$1.25",
    image: glue,
  },
  {
    title: "Pencil Sharpener",
    description: "Durable sharpener for all standard pencils.",
    price: "$0.85",
    image: sharpener,
  },
];

const StationeryProducts = () => {
  return (
    <div className="d-flex flex-wrap gap-2 mt-8 ml-5">
      {stationeryProducts.map((product, index) => (
        <div
          className="card d-flex flex-column mb-5" 
          style={{ width: "18rem", height: "28rem" }}
          key={index}
        >
          <img
            src={product.image}
            className="card-img-top h-[200px]"
            alt={product.title}
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title font-bold">{product.title}</h5>
            <p className="card-text flex-grow-1">{product.description}</p>
            <p className="text-lg font-semibold mt-auto">{product.price}</p>
            <a href="#" className="btn btn-primary mt-2">
              Add to Cart
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StationeryProducts;
