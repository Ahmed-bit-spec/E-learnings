import React, { ReactNode } from 'react'
import Sidebar from './_components/Sidebar'
import Header from './_components/Header'

const layout = ({children} : {children: ReactNode}) => {
  return (
    <div className="flex"> 
      
      <div className='w-64 fixed hidden sm:block h-screen border-r bg-white'>
        <Sidebar />
      </div>

      <div className='flex-1 sm:ml-64 min-h-screen'>
        <div className="sticky top-0 z-10 w-full bg-white">
          <Header />
        </div>
        
        <main className='p-4'>
          {children}
        </main>
      </div>

    </div>
  )
}

export default layout