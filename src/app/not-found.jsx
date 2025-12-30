import Link from 'next/link';
import React from 'react';
import { MdOutlineNearbyError } from "react-icons/md";

const Error404 = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen mx-auto space-y-4'>
        <MdOutlineNearbyError size={100} className='text-primary' />
        <h2 className='text-4xl font-bold'>Page Not Found</h2>
        <Link href={"/"} className='font-semibold text-secondary btn btn-primary btn-outline hover:text-white'>Go To Home</Link>
        </div>
    );
};

export default Error404;