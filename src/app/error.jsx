"use client"
import { ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const error = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen mx-auto space-y-4'>
            <ShieldAlert className='text-5xl text-primary'/>
            <h2 className='text-4xl font-bold text-secondary'>Error - 404</h2>
            <Link href={"/"} className='font-semibold text-secondary btn btn-primary btn-outline hover:text-white'>Go To Home</Link>
        </div>
    );
};

export default error;