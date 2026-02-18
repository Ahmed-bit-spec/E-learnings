import React, { useEffect, useState } from 'react'
import GlobalApi from '../../../_utils/GlobalApi'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import CourseItem from './CourseItem';
import Link from 'next/link';
import useSearch from '@/Context/SearchContext';

// Nooca cutubka (Chapter)
interface Chapter {
  name: string;
  videoUrl: string;
}

// Nooca koorsada (Course)
interface Course {
  name: string;
  desc: string;
  price: number;
  reactNative: {
    url: string;
  }[];
  slug: string;
  chapters: Chapter[];
}
const CourseList = () => {
  const {searchValue, setSearchValue} = useSearch();
  const [courseList, setCourseList] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);

  useEffect(() => {
    getAllCourses(); // Magaca function-ka waan saxay (Courses)
  }, []);

  const getAllCourses = () => {
    GlobalApi.getAllCourseList().then(resp => {
      // HUBI: Haddii query-gaagu ahaa 'coursesLists', halkan ku qor magacaas saxda ah
      console.log(resp); // Tani waxay kaa caawinaysaa inaad aragto qaabka xogtu u timid
      setCourseList(resp?.coursesLists || []);
    }).catch(err => {
      console.error("Xogta lama keeni karo:", err);
    });
  };

  useEffect ( () => {
   if(searchValue.trim() === ''){
    setFilteredCourses(courseList);

   }else{

    const result = courseList.filter((course) => course.name.toLowerCase().includes(searchValue.toLowerCase()));

    setFilteredCourses(result)
   }

  }, [searchValue, courseList])

  return (
    <div className='p-4 bg-white rounded-lg mt-6'>
      {/* Qaybta Header-ka */}
      <div className='flex items-center justify-between'>
        <h2 className='text-[20px] font-bold text-primary'>All courses</h2>

        <div className="relative w-[180px]">
          <select
            className="w-full appearance-none rounded-md border border-input  px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            defaultValue="all"
          >
            <option value="all">All</option>
            <option value="paid">Paid</option>
            <option value="free">Free</option>
          </select>

        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "auto auto auto", gap:"15px"}}>
        {filteredCourses?.length > 0 ? filteredCourses.map((item, index) => (
          <Link href={`/course-preview/${item.slug}`} key={index}>
          <div>
            <CourseItem course={item} />
          </div>

          </Link>
        )):

        [1,2,3,4,5,6,7].map( (item, index) => (

          <div key={index} className='w-full mt-4 h-60 rounded-xl bg-slate-200 animate-pulse'></div>
        ))
      
      }
      </div>

      {/* Haddii xog la weayo */}
      {courseList.length === 0 && (
        <div className='mt-10 text-center text-gray-400'>
          Koorsooyin lama helin.
        </div>
      )}
    </div>
  );
}

export default CourseList
