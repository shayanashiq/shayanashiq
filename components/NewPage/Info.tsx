import React from 'react'
import { TfiYoutube } from "react-icons/tfi";
import { MdOutlinePostAdd } from "react-icons/md";
import Link from 'next/link';
import { FaLinkedin } from "react-icons/fa";
import InfoSection from '../Elements/InfoSection';
// import commentLinkIn from "@/public/comment.jpg";


const data=[
  {
  id:"1",
  heading : "Youtube To Post",
  discriptipn : 
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi ea recusandae exercitationem ratione sit, tempore dolor qui doloribus perspiciatis suscipit harum hic provident quae officia nam facere illo eum iure.",
  image:''
},
{
  id:"2",
  heading : "LinkedIN Comments Generator",
  discriptipn : 
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi ea recusandae exercitationem ratione sit, tempore dolor qui doloribus perspiciatis suscipit harum hic provident quae officia nam facere illo eum iure.",
  image:'commentLinkIn'
},
];

export default function info() {
  return (
    <div className=''>
      <div className='md:w-[300px] w-[150px] mx-auto'>
        <h1 className='text-[2xl] md:text-3xl font-bold'>Tools are available</h1>
      </div>
      <div className='md:w-[1200px] px-28 mx-auto mt-16 md:mt-28 flex flex-row md:gap-32'>
        <div className='md:w-[200px] md:h-[150px] h-[90px] w-[150px] pt-4 md:pt-7 flex justify-center '>
          <Link href={"./YoutubetoPost"}>
        <TfiYoutube className='md:h-[100px] md:w-[100px] p-2 border md:border-2 border-red-500 
        rounded-lg h-[70px] w-[70px]   text-red-600 hover:-translate-y-2  duration-300 hover:shadow-2xl
        hover:h-[120px] hover:w-[120px]'/>
        </Link>
        </div>
        <div className='md:w-[200px] md:h-[150px] h-[90px] w-[150px]  pt-4 md:pt-7 flex justify-center 
        '>
          <Link href={"./LinkComment"}>
        < FaLinkedin className='md:h-[100px] md:w-[100px] h-[70px] w-[70px] p-2 border md:border-2
         border-blue-500 rounded-lg  text-blue-700 hover:-translate-y-2  duration-300 hover:shadow-2xl
          hover:h-[120px] hover:w-[120px]'/>
        </Link>
        </div>
        <div className='md:w-[200px] md:h-[150px] h-[90px] w-[150px]  pt-4 md:pt-7 flex justify-center'>
          <Link href={"./WebConCreat"}>
        <MdOutlinePostAdd className='md:h-[100px] md:w-[100px] h-[70px] w-[70px] p-2 border md:border-2
         border-red-500 rounded-lg   text-red-600 hover:-translate-y-2  duration-300 hover:shadow-2xl
         hover:h-[120px] hover:w-[120px]'/>
        </Link>
        </div>
      </div>
      <div>
        <div className='w-[500px] mx-auto'>
          <h1 className='font-semibold md:font-bold text-2xl md:text-3xl mx-auto mt-16 md:mt-24'>
            Information about these tools 
          </h1>
        </div>
        <div className='mx-auto p-10 mt-12 md:mt-10'>
          {data.map((item) =>{
            return(
                <InfoSection
                key={item.id}
                id={item.id}
                heading={item.heading}
                description={item.discriptipn}
                image={item.image}
                imageFirst={item.image}
                />
                );
              })}
        </div>
      </div>
    </div>
  )
}
