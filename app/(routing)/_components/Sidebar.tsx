"use client"
import { BadgeIcon, BookOpen, GraduationCap, LayoutGrid, Mail, MailCheck } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import Logo from './Logo'
import path from 'path'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser } from '@clerk/nextjs'




const Sidebar = () => {

    const {user} = useUser()

    const NavbarItem = [

    {
        id:1,
        menuName: "Dashboard",
        menuIcon: BookOpen,
        path: '/dashboard',
        auth: user
    },
    {
        id:8,
        menuName: "All courses",
        menuIcon: BookOpen,
        path: '/courses',
        auth: true
    },
    {
        id:4,
        menuName: "Store",
        menuIcon: LayoutGrid,
        path: '/store',
        auth: true


    },
    {
        id:2,
        menuName: "MemberShip",
        menuIcon: BadgeIcon,
        path: '/membership',
        auth: true

    },
    {
        id:3,
        menuName:"Be Instructor",
        menuIcon: GraduationCap,
        path: '/instructor',
        auth: true

    },

    {
        id:5,
        menuName:"Newsletter",
        menuIcon: MailCheck,
        path: '/newsletter',
        auth: true

    },
    
]


    const path = usePathname();
  return (
    <div className='p-5 shadow border- bg-white h-screen'>

       <Logo />

       <hr className='mt-6'/>
        <div className='mt-6'>
            {
                NavbarItem.map( (item, index) => item.auth && (
                    <Link href={item.path} key={index}>
                   <div   className={`flex gap-3 mt-4 p-3 text-[20px] items-center text-gray-400 cursor-pointer hover:bg-primary hover:text-white rounded-md transition-all ease-in-out duration-200 group 
                    ${path.includes(item.path)&& 'bg-primary text-white'}`}>
                    <item.menuIcon  className='group-hover:animate-bounce'/>
                    <h1>{item.menuName}</h1>
                   </div>

                   </Link>
                ))
            }
        </div>
    </div>
  )
}

export default Sidebar
