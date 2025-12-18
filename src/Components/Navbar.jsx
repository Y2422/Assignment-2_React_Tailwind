import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const [isActive, setisActive]= useState(true)
  return (
    <>
      <div className='bg-sky-950 p-8 sticky top-0 z-40'>
              <div className=' container flex justify-between'>


              <NavLink to={'/'} className='flex text-center text-white text-3xl font-bold ms-6'>START FRAMEWORK</NavLink>
              <div className='menu flex gap-4 text-white text-xl font-bold me-6'>
                <ul>
                <NavLink to= {'About'}   className={({ isActive }) =>
    isActive ? ' bg-teal-600 p-2 rounded-md': 'transparent'} >ABOUT</NavLink>
                </ul>
                <ul>
                  <NavLink to={'Portfolio'} className={({ isActive }) =>
    isActive ? ' bg-teal-600 p-2 rounded-md': 'transparent'}  >PORTFOLIO</NavLink>
                </ul>
                <ul>
                  <NavLink to={'Contact'} className={({ isActive }) =>
    isActive ? ' bg-teal-600 p-2 rounded-md': 'transparent'}  >CONTACT</NavLink>
                </ul>
              </div>
      </div>
      </div>
    </>
  )
}
