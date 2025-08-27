import Link from 'next/link'
import React from 'react'


export default function B1() {
  return (
    <div>
      <Link href={"./Imortant"}>
        <button className='bg-red-600 hover:bg-red-800 text-white font-bold px-4 py-2 trasnsition-all duration-300 border rounded-lg text-sm'>
                <h1>Install Extantion</h1>
        </button>
      </Link>
    </div>
  )
}
