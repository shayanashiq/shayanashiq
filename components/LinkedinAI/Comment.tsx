import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import BLinked from '../Elements/BLinked';
import { IoCloudDownloadOutline } from "react-icons/io5";
import Image from 'next/image';
import LinkedIN from "@/public/Linkedin-post.png";
import { FaArrowRightLong } from "react-icons/fa6";


export default function Comment() {
  return (
    <div className=''>
        <div className='md:w-[1200px] w-[600px] mt-10 p-3 md:px-5 md:py-4 mx-auto bg-slate-200
         grid grid-cols-2 gap-2 '>
            <div className='flex flex-row gap-2'>
              <FaLinkedin  className='md:h-[100px] md:w-[100px] h-[60px] w-[60px]  text-blue-700'/>
              <div>
                <h1 className='font-bold text-2xl md:text-4xl'>Linked In Extantion</h1>
                <p className='text-xl md:text-2xl flex flex-row gap-4'>Install Now  
                <IoCloudDownloadOutline className='py-2 md:h-10 md:w-10 h-8 w-8 text-green-1000
                hover:text-green-700 transition-all duration-200'/>
                </p>
              </div>
            </div>
            <div className='flex justify-end'>
              <BLinked/>
            </div>
        </div>
        <div className='md:w-[1200px] mx-auto mb-10 md:grid md:grid-cols-3  hidden'>
          <div>
          <Image
          src={LinkedIN}
          alt=''
          className='md:w-[600px] md:h-[400px] md:mt-14 md:block '
          />
          </div>
          <div className='w-[200px] mx-auto'>
            <FaArrowRightLong className='h-[100px] w-[100px]  mt-40 mx-auto'/>
          </div>
          <div className='w-[500px] mt-14'>
            <Image
            src={LinkedIN}
            alt=''
            />
          </div>
        </div>
    </div>
  )
}
