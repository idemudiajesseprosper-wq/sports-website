"use client";

import React from 'react'
import Link from "next/link";
import {IoMdMenu,IoMdClose} from 'react-icons/io'
import { useState } from "react";

export default function Header() {
const [nav, setNav] = useState(false);

  const toggleNav = () => {
    setNav(!nav);
  }
  return (
   <div className="flex justify-between h-15  items-center px-10">
        <span className="text-2xl font-bold">The Sports Wire</span>

        <div className="md:hidden cursor-pointer ml-auto" onClick={toggleNav}>  
          <IoMdMenu className="text-4xl"/>
        </div>

        <nav className="hidden md:block">
          <ul className="flex gap-5">
            <li><Link href="/" className='relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full font-sans'>Home</Link></li>
            <li><Link href="#news" className='relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full'>News</Link></li>
            <li><Link href="#Fans Forum" className='relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full'>Fans Forum</Link></li>
            <li><Link href="#contact us" className='relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full'>Contact</Link></li>
          </ul>
        </nav>

       
          <nav className={`absolute bg-black w-full h-screen top-0 ${nav ? "right-0" : "-right-full"} flex justify-center items-center text-4xl text-white transition-all duration-500 ease-in-out z-20`} >
          <div >
          <IoMdClose className="absolute top-7 right-7 md:hidden cursor-pointer " onClick={toggleNav}/>
          </div>
          <ul className="flex flex-col gap-2 ">
            <li><Link href="/">Home</Link></li>
            <li><Link href="#news">News</Link></li>
            <li><Link href="#Fans Forum">Fans Forum</Link></li>
            <li><Link href="#contact us">Contact</Link></li>
          </ul>
        </nav>
        
        
        <a href="#highlights" className="hidden md:block">
          <button className="text-lg cursor-pointer">Watch Highlighs</button>
        </a>
        
      </div>
  )
}
