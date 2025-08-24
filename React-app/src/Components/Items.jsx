import React from "react";
import products from "../data/product.js";

const Items = () => {
  return (
    <div className="d-flex flex-wrap gap-2 mt-8 ml-5">
      {products.map((item, index) => (
        <div
          className="card d-flex flex-column mb-5"
          style={{ width: "18rem", height: "28rem" }} // fixed height for consistency
          key={index}
        >
          <img src={item.image} className="card-img-top" alt={item.title} />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title font-bold">{item.title}</h5>
            <p className="card-text flex-grow-1">{item.description}</p>
            <a href="#" className="btn btn-primary mt-auto">
              Add to Cart
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Items;
