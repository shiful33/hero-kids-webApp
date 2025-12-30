import { Loader } from 'lucide-react';
import React from 'react';

const loading = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen mx-auto space-y-4'>
            <h2 className='text-5xl font-bold text-gray-500 animate-pulse'>Loading...</h2>
            <Loader  className='text-4xl text-primary'/>
        </div>
    );
};

export default loading;