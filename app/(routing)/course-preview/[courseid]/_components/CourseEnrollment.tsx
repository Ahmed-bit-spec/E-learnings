import { Button } from '@/components/ui/button'
import React from 'react'

const CourseEnrollment = () => {
  return (
    <div className='p-5 text-center rounded-sm bg-primary flex flex-col'>
      <h2 className='text-2xl font-bold text-white m-2'>Enroll to the Course</h2>
      <h2 className='text-white font-light m-2'>Enroll Now to Start Learning and Building</h2>

      <Button className='bg-white text-primary hover:bg-white hover:text-primary m-2'>Enroll Now</Button>
    </div>
  )
}

export default CourseEnrollment
