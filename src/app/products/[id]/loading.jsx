import React from 'react';
import ProductSkeleton from '../../../components/skeleton/ProductSkeleton';


const loading = () => {
    return (
        <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
            {[...Array(9)].map((_, index) => (
                <ProductSkeleton key={index}></ProductSkeleton>
            ))}
        </div>
    );
};

export default loading;