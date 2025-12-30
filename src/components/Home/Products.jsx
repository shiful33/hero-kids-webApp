import React from "react";
// import products from "../../data/toys.json";
import ProductCard from "../cards/ProductCards";
import { getProducts } from "../../actions/server/product";

const Products = async () => {
    const products = (await getProducts()) || [];
  return (
    <div>
      <h2 className="mb-10 text-4xl font-bold text-center text-primary">
        Our Products
      </h2>

      <div className="grid grid-cols-1 gap-6 m-4 lg:m-0 md:grid-cols-2 lg:grid-cols-4">
        {products && products.length > 0
          ? products.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))
          :
            [1, 2, 3].map((n) => (
              <div key={n} className="w-full skeleton h-80 rounded-2xl"></div>
            ))}
      </div>
    </div>
  );
};

export default Products;
