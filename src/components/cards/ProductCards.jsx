"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar, FaStarHalfAlt, FaCartPlus, FaEye } from "react-icons/fa";

const ProductCard = ({ product }) => {
  if (!product) {
    return <div className="w-full skeleton h-80 rounded-2xl"></div>;
  }

  const { _id, title, image, price, discount, ratings, reviews, sold } = product;
  const discountedPrice = price - (price * (discount || 0)) / 100;

  return (
    <div className="w-full transition-all duration-300 border shadow-sm card bg-base-100 border-base-200 hover:shadow-md group">
      <figure className="relative px-4 pt-4 overflow-hidden">
        <div className="flex items-center justify-center w-full h-48 overflow-hidden bg-slate-50 rounded-xl">
          <Image
            src={image}
            alt={title}
            width={300}
            height={300}
            className="object-contain p-2 transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        {discount > 0 && (
          <div className="absolute font-bold shadow-sm badge badge-secondary top-6 left-6">
            {discount}% ছাড়
          </div>
        )}
      </figure>

      <div className="gap-1 p-5 card-body">
        <h2 className="card-title text-base font-bold line-clamp-2 min-h-[3rem]">
          {title}
        </h2>

        <div className="flex items-center gap-2">
          <div className="flex text-sm text-yellow-400">
            <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
          </div>
          <span className="text-xs text-base-content/60">({reviews})</span>
        </div>

        <div className="flex items-end justify-between mt-2">
          <div className="flex flex-col">
            <span className="text-xl font-black text-primary">৳{discountedPrice}</span>
            {discount > 0 && <span className="text-xs line-through text-base-content/50">৳{price}</span>}
          </div>
          <div className="text-xs font-semibold text-base-content/70">{sold}টি বিক্রি হয়েছে</div>
        </div>

        {/* Buttons Section */}
        <div className="grid grid-cols-2 gap-2 mt-4 card-actions">
          <Link 
            href={`/products/${_id}`} 
            className="gap-1 rounded-lg btn btn-outline btn-primary btn-sm"
          >
            <FaEye /> Details
          </Link>
          <button className="gap-1 text-white rounded-lg btn btn-primary btn-sm">
            <FaCartPlus /> Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;