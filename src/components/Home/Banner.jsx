import Image from 'next/image';
import { fontBangla } from "@/src/app/layout";
import React from 'react';

const Banner = () => {
    return (
        <div className='items-center justify-between m-4 lg:m-0 lg:flex'>
            <div className='flex-1 space-y-5'>
                <h2 className={`${fontBangla.classNaame} text-3xl font-bold md:text-4xl lg:text-5xl text-primary leading-16`}>
                    আপনার শিশুর সুন্দর ভবিষ্যৎ{" "} <br/> <span className='text-neutral-700'>আমাদের কাম্য।</span> </h2>
                <p className='font-medium text-secondary'>Buy Every Toys With Up To <span className='text-3xl font-bold text-primary'>35%</span> Discount</p>
                <button className='btn btn-primary'>Explore All</button>
            </div>

            <div>
                <Image alt='hero-image' src={"/assets/hero.png"} width={500} height={400} />
            </div>
        </div>
    );
};

export default Banner;