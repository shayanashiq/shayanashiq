import React from 'react'
import { TiSocialYoutubeCircular } from "react-icons/ti";
import BLinked from '../Elements/BLinked';
import { IoCloudDownloadOutline } from "react-icons/io5";

export default function Comment() {
  return (
    <div className='md:w-[1200px] w-[600px] mt-10 p-3 md:px-5 md:py-3 mx-auto bg-slate-200'>
        <div className='grid grid-cols-2 gap-2 '>
            <div className='flex flex-row gap-2'>
              <TiSocialYoutubeCircular  className='md:h-[90px] md:w-[90px] h-[60px] w-[60px]  text-red-700'/>
              <div>
                <h1 className='font-bold text-2xl md:text-4xl'>Linked In Extantion</h1>
                <p className='text-xl md:text-2xl flex flex-row gap-4'>Install Now  
                <IoCloudDownloadOutline className='py-2 md:h-10 md:w-10 h-8 w-8 text-green-950
                 hover:text-green-700 transition-all duration-200'/>
                </p>
              </div>
            </div>
            <div className='flex justify-end'>
              <BLinked/>
            </div>
        </div>
    </div>
  )
}
