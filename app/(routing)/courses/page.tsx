"use client"
import React from 'react'
import WelcomeBanner from './_components/WelcomeBanner'
import CourseList from './_components/CourseList'
import Sidebanner from './_components/Sidebanner'
const page = () => {
  return (
    // 'flex-col' moobaylka, 'lg:flex-row' shaashadaha waaweyn
    <div style={{display: "flex"}}>

      {/* Bidix: Wuxuu qaadanayaa booska intiisa badan (Flexible) */}
      <div className='flex-1'>
        <WelcomeBanner />
        <CourseList />
      </div>

      {/* Midig: Sidebar-ka "Hello World" - sii balac go'an */}
      <div className='hide md:block' style={{width: "30%", marginLeft: "20px"}}>
       <Sidebanner />
      </div>

    </div>
  )
}

export default page
