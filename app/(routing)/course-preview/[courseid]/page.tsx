"use client"

import { useParams, usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import CourseVideoDescription from './_components/CourseVideoDescription';
import GlobalApi from '@/app/_utils/GlobalApi';
import CourseEnrollment from './_components/CourseEnrollment';
import CourseContentSection from './_components/CourseContentSection';

const  CoursePreview = () => {

    const [courseInfo, setCourseInfo] = useState([] as any);

    const path = useParams();

     const getCourseBySlug = () => {

        GlobalApi.getCourseBySlug(path.courseid).then(respt => {

            console.log(respt)

            setCourseInfo(respt?.coursesList)
        })
    }

    useEffect( () => {

        path.courseid&&getCourseBySlug();
    }, [path.courseid])


  return (
    <div className='grid grid-cols-1 md:grid-cols-3 p-5 gap-3'>

        <div className='col-span-2 bg-white p-3'>
        <CourseVideoDescription course={courseInfo}/>
        </div>
        <div className='col-span-1'>
        <CourseEnrollment />

        <CourseContentSection course={courseInfo}/>
        </div>
    </div>
  )
}

export default  CoursePreview
