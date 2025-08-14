"use client"
import React from "react";
import { CreditCard } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close mobile menu after clicking
  };

  return (
    <div className="flex items-center justify-center z-20 fixed w-full py-4 sm:py-[30px] px-4 sm:px-0">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="flex p-1.5 items-center justify-between gap-4 sm:gap-10 rounded-[43px] bg-white/70 backdrop-blur-sm">
          {/* Logo/Brand */}
          <div className="flex items-center gap-1">
            <div className="rounded-[43px] bg-white p-1.5">
              <CreditCard className="w-7 h-7 text-sky-400" strokeWidth={2} />
            </div>
            <div className="text-[#252525] font-sans text-xl font-semibold leading-none">
              Credit Split
            </div>
          </div>

          {/* Middle Navigation */}
          <div className="hidden md:flex items-center font-sans gap-4 lg:gap-[28px]">
            <button onClick={() => scrollToSection('home')} className="text-[#252525] text-sm font-medium leading-none hover:text-sky-400 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-[#252525] text-sm font-medium leading-none hover:text-sky-400 transition-colors">
              How It Works
            </button>
            <button onClick={() => scrollToSection('features')} className="text-[#252525] text-sm font-medium leading-none hover:text-sky-400 transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('security')} className="text-[#252525] text-sm font-medium leading-none hover:text-sky-400 transition-colors">
              Security & Compliance
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-[#252525] text-sm font-medium leading-none hover:text-sky-400 transition-colors">
              FAQ
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-[#252525] p-2" onClick={toggleMenu}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>

          {/* Get Started Button */}
          <div className="hidden md:flex p-[12px_26px] justify-center items-center gap-2.5 rounded-[33px] bg-white hover:bg-gray-50 transition-colors">
            <Link href="/auth">
              <button className="text-sky-400 font-sans text-base font-medium leading-[22px]">
                Get Started
              </button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-2xl shadow-lg animate-slideDown">
            <div className="flex flex-col p-4 gap-4">
              <button onClick={() => scrollToSection('home')} className="text-[#252525] py-2 px-4 font-medium hover:text-sky-400 text-left">
                Home
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-[#252525] py-2 px-4 font-medium hover:text-sky-400 text-left">
                How It Works
              </button>
              <button onClick={() => scrollToSection('features')} className="text-[#252525] py-2 px-4 font-medium hover:text-sky-400 text-left">
                Features
              </button>
              <button onClick={() => scrollToSection('security')} className="text-[#252525] py-2 px-4 font-medium hover:text-sky-400 text-left">
                Security & Compliance
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-[#252525] py-2 px-4 font-medium hover:text-sky-400 text-left">
                FAQ
              </button>
              <Link href="/auth">
                <button className="text-sky-400 py-2 px-4 font-medium text-left hover:text-sky-500">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;