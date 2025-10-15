"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { IoMdMenu, IoMdClose } from "react-icons/io";

export default function Header() {
  const [nav, setNav] = useState(false);

  const toggleNav = () => setNav(!nav);

  // ✅ Prevent background scroll when mobile nav is open
  useEffect(() => {
    if (nav) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [nav]);

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <header className="flex justify-between items-center h-15 px-6 sm:px-6 md:px-10 relative z-30">
      {/* Logo */}
      <span className="text-2xl font-bold">The Sports Wire</span>

      {/* Mobile Menu Icon */}
      <div className="md:hidden cursor-pointer ml-auto" onClick={toggleNav}>
        <IoMdMenu className="text-4xl" />
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:block">
        <ul className="flex gap-5">
          <li>
            <Link
              href="/"
              className="relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full font-sans"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="#news"
              className="relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              News
            </Link>
          </li>
          <li>
            <Link
              href="#Fans Forum"
              className="relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              Fans Forum
            </Link>
          </li>
          <li>
            <Link
              href="#contact us"
              className="relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-[3px] after:w-0 after:bg-gray-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>

      {/* ✅ Mobile Slide Menu */}
      <nav
        className={`fixed md:hidden bg-black w-full h-[100dvh] top-0 left-0 transform ${
          nav ? "translate-x-0" : "translate-x-full"
        } flex flex-col justify-center items-center text-4xl text-white transition-transform duration-500 ease-in-out z-50`}
      >
        <IoMdClose
          className="absolute top-7 right-7 cursor-pointer text-4xl"
          onClick={toggleNav}
        />
        <ul className="flex flex-col gap-4 text-center">
          <li onClick={toggleNav}>
            <Link href="/">Home</Link>
          </li>
          <li onClick={toggleNav}>
            <Link href="#news">News</Link>
          </li>
          <li onClick={toggleNav}>
            <Link href="#Fans Forum">Fans Forum</Link>
          </li>
          <li onClick={toggleNav}>
            <Link href="#contact us">Contact</Link>
          </li>
        </ul>
      </nav>

      {/* Highlight Button (Desktop only) */}
      <a href="#highlights" className="hidden md:block">
        <button className="text-lg cursor-pointer">Watch Highlights</button>
      </a>
    </header>
    </div>
    
  );
}
