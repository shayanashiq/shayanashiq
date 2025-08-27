import React from 'react'
import { FaArrowRight } from "react-icons/fa";


export default function B2() {
  return (
    <div className='w-[140px]'>
      <button className='bg-gray-400 group hover:bg-gray-800 trasnsition-all duration-300 text-white font-bold px-4 py-2 border rounded-lg text-sm flex flex-row gap-2'>
        Learn More 
        <FaArrowRight   size={15} className='mt-1 rotate-90 group-hover:rotate-0 transition-all duration-300 text-sm'/>
      </button>
      
    </div>
  )
}
