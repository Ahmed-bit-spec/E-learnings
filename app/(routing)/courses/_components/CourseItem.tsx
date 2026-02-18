import Image from 'next/image';
import React from 'react'

interface CourseProps {
  course: {
    name: string;
    desc: string;
    price: number;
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

const CourseItem = ({ course }: CourseProps) => {
  return (
    <div className='mt-6 cursor-pointer ' style={{border: "0.5px solid #80808033", borderRadius: "20px", width: "350px", boxShadow: "0 0 20 red"}}>
    <Image style={{borderRadius: "20px 20px 0 0"}} src={course?.reactNative[0]?.url} width={500} height={150} alt='image' className=' border-t  rounded-xl object-cover w-full'/>

   <div className='w-full overflow-hidden flex flex-col gap-1 p-5'> 
  {/* 2. Truncate needs a block or inline-block display to work */}
  <h2 className='font-semibold truncate block w-full'>
    {course.name}
  </h2>
  
  {/* 3. For descriptions, line-clamp is usually better than truncate */}
  <h2 className='text-[12px] text-gray-400 line-clamp-2'>
    {course.desc}
  </h2>

  <div className='flex gap-2'>
    <Image src={'/youtube.png'} height={20} width={20} alt='youtube'/>

    <h2 className='text-[14px] text-gray-400'>Watch On Youtube</h2>
  </div>
</div>
    </div>
  )
}

export default CourseItem