import React from 'react'
import Image from 'next/image'
import L1 from '@/public/1.png';
import Link from 'next/link';

export default function Navbar() {
  return (
    <div className='w-[500px] md:w-[1300px] mt-5   mx-auto flex flex-row justify-between	'>
        <div className='flex flex-row'>
            <Image
            src={L1}
            alt=''
            className='w-[70px] h-[70px] md:w-[100px] md:h-[100px] '
            />
           <h1 className='md:py-5 py-2  md:text-2xl font-bold text-gray-600 w-[20px]'>Chorme Extantions</h1> 
           
        </div>
        <div className='px-10 py-10 space-x-10'>
            <Link href={"/"} className='font-bold hover:text-red-500 text-black transition-all duration-200'>
              Home
            </Link>
            <Link href={"./Imortant"} className='font-bold hover:text-red-500 text-black 
            transition-all duration-200'>
              Info
            </Link>
        </div>
    </div>
  )
}
