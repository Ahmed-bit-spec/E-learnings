import GlobalApi from '@/app/_utils/GlobalApi'
import Image from 'next/image';
import React from 'react'
import VideoPlayer from './VideoPlayer';
import Markdown from 'react-markdown';

interface CourseProps {
  course: {
    name: string;
    desc: string;
    price: number;
    bigDesc: {

      markdown: string
    };

    reactNative: {

        url: string
    }[];
    slug: string;
    chapters: {
        name: string;
        videoUrl: string;
    }[];
  }
}
const CourseVideoDescription = ({course} : CourseProps) => {

   
  return (
    <div>
      <h2 className='text-2xl font-bold'>{course?.name}</h2>
      <p className='text-gray-500 text-[14px] mb-3'>{course?.desc}</p>

      {/* Video Player */}

      <VideoPlayer videoUrl={course?.chapters?.[0]?.videoUrl} />

      {/* description */}

      <h2 className='mt-5 text-[17px] font-semibold'>About This Course</h2>
      <div className='text-[14px] font-light mt-4 leading-6'>

        <Markdown >{course?.bigDesc?.markdown}</Markdown>
      </div>
   </div>
  )
}

export default CourseVideoDescription
