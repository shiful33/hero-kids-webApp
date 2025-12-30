import React from 'react';
import Products from "../../components/Home/Products";


export const metadata = {
    title: "All Products",
    description: "Generale by create next app",
};

const ProductsPage = () => {
    return (
        <div>
            <Products></Products>
        </div>
    );
};

export default ProductsPage;