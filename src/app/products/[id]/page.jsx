import React from "react";
import Image from "next/image";
import {
  FaStar,
  FaCartPlus,
  FaCheckCircle,
  FaQuestionCircle,
} from "react-icons/fa";
import { getProductById } from "./product";
import { getSingleProduct } from "../../../actions/server/product";


export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getSingleProduct(id);

  if (!product) return { title: "Product Not Found" };

  return {
    title: product.title,
    description: product.bangla,
    openGraph: {
      title: `${product.title} - Hero Kids`,
      description: `৳${product.price} মূল্যে কিনুন ${product.bangla}। শিশুদের প্রাথমিক গণিত শেখার জন্য সেরা।`,
      images: [product.image],
    },
    twitter: {
      card: "summary_large_image",
      images: [product.image],
    },
  };
}

const ProductDetailsPage = async ({ params }) => {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold text-gray-500">
          প্রোডাক্টটি পাওয়া যায়নি!
        </h1>
      </div>
    );
  }

  const discountedPrice =
    product.price - (product.price * (product.discount || 0)) / 100;

  return (
    <div className="min-h-screen pb-20 bg-white">
      <div className="container px-4 py-10 mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Product Image */}
          <div className="flex items-center justify-center p-8 border bg-slate-50 rounded-3xl border-slate-100">
            <Image
              src={product.image}
              alt={product.title}
              width={600}
              height={600}
              className="object-contain transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-black leading-tight text-gray-800">
                {product.title}
              </h1>
              <p className="mt-2 text-xl font-bold text-primary">
                {product.bangla}
              </p>
            </div>

            {/* Rating & Sold */}
            <div className="flex items-center gap-4">
              <div className="flex text-yellow-400">
                <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
              </div>
              <span className="text-gray-500">({product.reviews} রিভিউ)</span>
              <div className="font-bold badge badge-outline text-success">
                {product.sold}টি বিক্রি হয়েছে
              </div>
            </div>

            {/* Price Section */}
            <div className="p-6 border bg-primary/5 rounded-2xl border-primary/10">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-primary">
                  ৳{discountedPrice}
                </span>
                {product.discount > 0 && (
                  <span className="text-lg text-gray-400 line-through">
                    ৳{product.price}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-semibold text-primary">
                সাশ্রয় করুন ৳{(product.price * product.discount) / 100}
              </p>
            </div>

            {/* Info List */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold">
                কেন এটি আপনার বাচ্চার জন্য সেরা?
              </h3>
              <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {product.info?.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-gray-600"
                  >
                    <FaCheckCircle className="text-success" /> {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 pt-4 sm:flex-row">
              <button className="flex-1 gap-2 text-white btn btn-primary btn-lg rounded-2xl">
                <FaCartPlus className="text-xl" /> Add To Cart
              </button>
              <button className="flex-1 btn btn-outline btn-primary btn-lg rounded-2xl">
                Your Cart
              </button>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="pt-10 mt-20 border-t">
          <h2 className="mb-6 text-2xl font-black">বিস্তারিত বর্ণনা</h2>
          <div className="leading-relaxed prose text-gray-600 whitespace-pre-line max-w-none">
            {product.description}
          </div>
        </div>

        {/* Q&A Section */}
        <div className="p-8 mt-20 bg-slate-50 rounded-3xl">
          <h2 className="flex items-center gap-2 mb-8 text-2xl font-black">
            <FaQuestionCircle className="text-primary" /> প্রশ্ন ও উত্তর
          </h2>
          <div className="space-y-4">
            {product.qna?.map((item, index) => (
              <div
                key={index}
                className="bg-white border collapse collapse-plus border-slate-200"
              >
                <input
                  type="radio"
                  name="my-accordion-3"
                  defaultChecked={index === 0}
                />
                <div className="text-lg font-bold collapse-title">
                  {item.question}
                </div>
                <div className="text-gray-600 collapse-content">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
