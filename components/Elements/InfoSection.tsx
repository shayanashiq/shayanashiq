import React from 'react'
import B1 from './B1';
import Image from 'next/image';
import Youtube from "@/public/Youtube.jpg";

interface Prop{
    id: string;
    heading : String;
    description: String; 
    image: String;
    imageFirst: String;
}

export default function InfoSection({ heading,description,image,imageFirst}:Prop) {
  return (
    <div 
        className={ 'grid md:grid-cols-2' +
        (imageFirst ? 'md:flex-row-reverse' : '')}
    >
      <div className='mx-auto'>
        <h1 className='text-xl md:text-3xl font-semibold '>{heading}</h1>
        <p className=' text-slate-600 mt-4 w-[500px]'>{description}</p>
        <div className='mt-6'>
          <B1/>
        </div>
      </div>
      <div>
        <Image
        src={Youtube}
        alt='image'
        height={600}
        width={600}
        className='md:mt-0 mt-4 border rounded-lg '
        />
      </div>
    </div>
  )
}
