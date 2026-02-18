import Image from 'next/image'
import React from 'react'

const WelcomeDashboardBanner = () => {
  return (
    <div className='flex flex-col md:flex-row gap-8 items-center bg-gradient-to-r from-white to-purple-50 rounded-3xl p-10 shadow-sm border border-gray-100 overflow-hidden relative'> 
      
      {/* TEXT CONTENT */}
      <div className='flex-1 z-10'>
        <h2 className='font-extrabold text-3xl md:text-4xl text-gray-900 leading-tight'>
          Welcome to <span className='text-[#7D41E1]'>Ahmed</span> Academy
        </h2>
        
        <p className='text-gray-500 text-lg mt-3 font-medium max-w-md'>
          Explore, Learn and Build All Real Life Projects. Your journey to mastery starts here.
        </p>

        <button className='mt-6 px-6 py-2 bg-[#7D41E1] text-white rounded-lg font-semibold hover:bg-[#6a35c4] transition-all shadow-md shadow-purple-200'>
          Get Started
        </button>
      </div>

      {/* IMAGE / ILLUSTRATION */}
      <div className='relative w-full md:w-auto flex justify-center'>
        {/* We use a different decorative background for the image to make it stand out */}
        <div className='absolute inset-0 bg-purple-200/30 blur-3xl rounded-full scale-75'></div>
        <Image 
          src="/side.png" // Replace with your laptop or student illustration
          width={220} 
          height={180} 
          alt='Learning Illustration' 
          className="object-contain relative z-10 drop-shadow-xl transform hover:scale-105 transition-transform duration-300"
        />
      </div>

    </div>
  )
}

export default WelcomeDashboardBanner