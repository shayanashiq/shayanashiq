'use client'
import Link from 'next/link'
import React from 'react'
import { useState } from 'react';

export default function BLinked() {

  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setIsLoading(true);
    // Simulate some async operation, like an API call
    setTimeout(() => {
      setIsLoading(false);
      alert('Installation Complete!');
    }, 2000);
  };

  
  return (
    <div>
       <Link href={"https://www.linkedin.com/feed/"}>
          <button onClick={handleClick} className='bg-blue-600 hover:bg-blue-800 text-white font-bold md:px-6 md:py-3
            px-3 py-1 trasnsition-all duration-200 border rounded-lg md:text-lg '>
                <h1 className=''>{isLoading ? 'Loading...' : 'Install'}</h1>
          </button>
       </Link>
    </div>
  )
}
