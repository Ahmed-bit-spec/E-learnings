"use client"

import { Button } from '@/components/ui/button'
import useSearch from '@/Context/SearchContext'
import { UserButton, useUser } from '@clerk/nextjs'
import { BellDot, Search } from 'lucide-react'
import React, { useState } from 'react'

const Header = () => {

  const {user}= useUser()

  const {searchValue, setSearchValue} = useSearch();

  return (
    <div className='p-4 flex justify-between bg-white'>
      <div className='flex gap-2 border rounded p-2'>
      <Search className='h-5 w-5'/>
      <input type="text" className='outline-0' placeholder='Search...'
      value={searchValue}
      onChange={ (event) => setSearchValue(event.target.value)}/>
      </div>
      <div className='flex gap-2 items-center'>
        <BellDot className='text-gray-500'/>

        {

          user ? <UserButton /> :<Button>Get Started </Button>

        }
      </div>

    </div>
  )
}

export default Header
