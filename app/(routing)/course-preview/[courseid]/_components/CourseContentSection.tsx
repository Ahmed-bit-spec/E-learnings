import { Lock, Play } from 'lucide-react';
import React, { useEffect, useState } from 'react'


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
const CourseContentSection = ({course} : CourseProps) => {

    const [activechapter, setActiveChapter] = useState(0);

    useEffect( () => {

        console.log(course)
    })
  return (
    <div className='p-3 bg-white rounded-sm mt-3'>
       <h2>Contents</h2>
      {

        course?.chapters?.map( (item, index) => (

            <div className={`p-2 text-[14p] flex justify-between items-center m-2 hover:bg-gray-200 hover:text-gray-500 border rounded-sm px-4 cursor-pointer 
            ${activechapter === index && 'bg-primary text-white hover:bg-primary hover:text-white'}`}>
                <h2 className='flex p-2 justify-between items-center'>
                    {index + 1}. {item.name}</h2>
                     {

                        activechapter !== index ? <Lock className='h-4 w-4'/> : <Play className='w-4 h-4' />
                     }
            </div>
        ))
      }
    </div>
  )
}

export default CourseContentSection
