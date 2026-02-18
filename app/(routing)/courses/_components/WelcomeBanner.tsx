import Image from 'next/image'
import React from 'react'


const WelcomeBanner = () => {


  return (
    <div className='flex gap-7 items-center bg-white rounded-2xl p-8 shadow-sm border border-gray-100'> 
     <div className="">
        <Image 
          src={"/side.png"} 
          width={150} 
          height={100} 
          alt='logo' 
          className="object-contain"
        />
     </div>

     <div>
        <h2 className='font-black text-5xl md:text-6xl tracking-tighter text-gray-900 leading-tight' style={{fontSize: "30px"}}>
          Welcome to <span className='text-[#7D41E1]'>Ahmed</span> Academy
        </h2>
        
        <h2 className='text-gray-500 text-lg mt-2 font-medium tracking-wide'>
          Explore, Learn and Build All Real Life Projects
        </h2>
     </div>
    </div>
  )
}

export default WelcomeBanner