import React from 'react';

const ProductSkeleton = () => {
    return (
        <div>
            <div className='flex flex-col gap-4 bg-white animate-pulse/50'>
            <div className='w-full h-48 bg-gray-300 rounded-md'></div>
            <div className='w-3/4 h-6 bg-gray-300 rounded'></div>
            <div className='w-1/2 h-4 bg-gray-300 rounded'></div>
            <div className='w-1/3 h-6 bg-gray-300 rounded'></div>
            <div className='w-full h-10 bg-gray-300 rounded'></div>
            </div>
        </div>
    );
};

export default ProductSkeleton;