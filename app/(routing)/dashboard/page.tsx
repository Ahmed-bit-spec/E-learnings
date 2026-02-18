import React from 'react'
import WelcomeDashboardBanner from './_components/WelcomeDashboardBanner'
import Sidebanner from '../courses/_components/Sidebanner'

const Dashboard = () => {
  return (
    <div className='flex flex-col md:flex-row gap-6 p-5'>

      {/* LEFT COLUMN: Main Dashboard Content */}
      <div className='flex-1 flex flex-col gap-8'>
        
        {/* 1. Welcome Section */}
        <WelcomeDashboardBanner />

        {/* 2. Stats Section (Quick Glance) */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            <div className='p-6 bg-blue-50 border border-blue-100 rounded-2xl'>
                <h3 className='text-blue-600 font-bold'>Courses In Progress</h3>
                <p className='text-2xl font-black'>3</p>
            </div>
            <div className='p-6 bg-purple-50 border border-purple-100 rounded-2xl'>
                <h3 className='text-purple-600 font-bold'>Completed</h3>
                <p className='text-2xl font-black'>12</p>
            </div>
            <div className='p-6 bg-orange-50 border border-orange-100 rounded-2xl'>
                <h3 className='text-orange-600 font-bold'>Points Earned</h3>
                <p className='text-2xl font-black'>1,250</p>
            </div>
        </div>

        {/* 3. Continue Learning Section */}
        <div>
            <h2 className='text-xl font-bold mb-4'>Continue Learning</h2>
            {/* You would map your courses here */}
            <div className='bg-white p-4 border rounded-xl flex items-center gap-4 shadow-sm'>
                <div className='h-16 w-16 bg-gray-200 rounded-lg animate-pulse'>
                  <img src="/download.jpeg" alt="" className='object-cover w-full h-full' />
                </div>
                <div className='flex-1'>
                    <h4 className='font-bold'>React for Beginners</h4>
                    <div className='w-full bg-gray-200 h-2 mt-2 rounded-full overflow-hidden'>
                        <div className='bg-primary h-full w-[45%]'></div>
                    </div>
                </div>
                <button className='text-primary font-medium'>Continue</button>
            </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Side Info */}
      <div className='hidden md:block w-full md:w-[300px] lg:w-[350px]'>
        <Sidebanner />
        {/* You can also add a "Top Instructors" or "Leaderboard" here later */}
      </div>

    </div>
  )
}

export default Dashboard