import React from "react";

const products = [
  {
    title: "Basic Tee",
    color: "Black",
    price: "Rs.300",
    image: "https://tse1.mm.bing.net/th/id/OIP.JsT7ciD1zH6YcPPNaR661QHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Basic Tee",
    color: "Aspen White",
    price: "Rs.500",
    image: "https://i5.walmartimages.com/seo/White-Tshirt-for-Men-Gildan-2000-Men-T-Shirt-Cotton-Men-Shirt-Original-Men-s-Shirts-Best-Mens-Classic-Short-Sleeve-Tee_c9ecef4f-8e1e-4f24-8786-e88f1846255c.a79d87519fef1e4e9d626ff3b446742c.jpeg",
  },
  {
    title: "Basic Tee",
    color: "Charcoal",
    price: "Rs.400",
    image: "https://rukminim2.flixcart.com/image/400/400/xif0q/t-shirt/x/v/n/m-printed-bal-krishna-original-imah75cbhttbptez.jpeg?q=70",
  },
  {
    title: "Artwork Tee",
    color: "Iso Dots",
    price: "Rs.400",
    image: "https://rukminim2.flixcart.com/image/400/400/xif0q/t-shirt/f/o/m/m-printed-bal-krishna-original-imah75cbwga7khbh.jpeg?q=70",
  },
    {
    title: "Artwork Tee",
    color: "Iso Dots",
    price: "$550",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/t-shirt/7/t/p/m-swggym01-ssversatile-original-imah3gf2ugzb5vs8.jpeg?q=70",
  },
    {
    title: "Artwork Tee",
    color: "Iso Dots",
    price: "$35",
    image: "https://rukminim2.flixcart.com/image/670/670/xif0q/t-shirt/d/h/q/m-jiobpm01-ssversatile-original-imahfgps7knawkgz.jpeg?q=70&crop=false",
  },
];

const ProductList = () => {
  return (
    <div className="bg-white">
      <div>
        <h2 className="font-bold mt-7 ml-5 text-2xl">T-Shirts</h2>
        <div className="mt-6 flex flex-rows ml-7 mr-3">
          {products.map((item, index) => (
            <div className="group relative" key={index}>
              <img
                src={item.image}
                alt={item.title}
                className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-70 w-[200px]"
              />
              <div className="mt-4 flex justify-between">
                <div>
                  <h3 className="text-sm text-gray-700">
                    <a href="#">
                      <span aria-hidden="true" className="absolute inset-0"></span>
                      {item.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{item.color}</p>
                </div>
                <p className="text-sm font-medium text-gray-900 w-[200px]">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
