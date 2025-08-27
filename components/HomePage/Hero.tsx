import React from 'react';
import Image from 'next/image';
import picexp from "@/public/contantexp.png";
import B1 from "@/components/Elements/B1";
import B2 from "@/components/Elements/B2";

export default function Hero() {
  return (
    <div>
        <div>
            <div className='w-[500px] mt-10 px-20 md:mx-auto'>
             <h1 className='md:text-3xl text-gray-600 font-bold '>Welcome to Chorme <span className='px-16 text-red-500'>Extantion</span></h1>
            </div>
            <div className='mt-10 grid md:grid-cols-2 md:w-[1500px] mx-auto'>
                <div className='md:w-[700px] px-20 p-10 '>
                    <h1 className='md:text-3xl font-bold  '> Creat short videos,contant using this tool</h1>
                     <p className='py-3'>Start Creating and Enjoy!</p>
                    <div className='flex flex-row gap-3'>
                        <B1/>
                        <B2/>
                    </div>
                </div>
                <div className=''>
                    <Image
                        src={picexp}
                        alt='pics'
                        className='shadow-lg'
                    />
                </div>
            </div>
            <div className='w-[500px] mx-auto mt-5'>
                <h1 className='font-bold text-2xl'>Add this <span className='text-red-500'>extantion</span> and enjoy its features</h1>
                <p className="px-[120px]">I hope it will help You</p>
            </div>
        </div>
    </div>
  )
}
