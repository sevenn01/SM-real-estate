'use client'
import React, { use, useEffect, useState } from 'react'
import { CiMenuBurger } from "react-icons/ci";
import { IoClose } from "react-icons/io5";
import Links from './Links';
// MobileMenu component for displaying a burger menu icon

function MobileMenu() {
    const [isOpen, setIsOpen] = useState(true);
    

    const menuHandle = () => setIsOpen(!isOpen);
    const closeHandle = () => setIsOpen(!isOpen);
//bg-gray-300/30
    
  return (
    <div className='w-full h-16 p-5 text-white flex items-center justify-between min-[900px]:hidden bg-green-700'>
        
            <span className='font-bold'>IM-NAFAT</span>


        <CiMenuBurger className='menu text-2xl cursor-pointer' onClick={menuHandle} />
        <div className={`w-[300px] h-full p-10 bg-gradient-to-b to-gray-300/50 from-green-800/50 backdrop-blur-2xl absolute top-0 left-[-100%] 
         ${!isOpen ? 'left-[0px]' : 'left-[-100%]'} transition-all duration-700 ease-in-out  `}>
          <div className="header w-full flex items-center justify-between">
            <h2 className="text-2xl font-bold">I-NAFAT</h2>
            <IoClose className='close text-[40px] cursor-pointer' onClick={closeHandle} />
          </div>
          <Links />
        </div>
    </div>
  )
}

export default MobileMenu