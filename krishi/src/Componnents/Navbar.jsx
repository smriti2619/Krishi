import React from 'react';
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-2 bg-white border-b border-gray-200">

      <div className="flex-1 flex items-center">
        <div className="relative w-96">
         <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {/* Search icon */}
            <CiSearch  className='w-[20px] h-[20px]'/>
          </span>
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-4 py-2 w-full rounded-md border border-gray-300 focus:outline-none focus:border-gray-400 text-gray-600"
          />
       
        </div>
      </div>

      <div className="flex items-center gap-6">
  
        <div className="flex items-center gap-2 text-gray-500 cursor-pointer hover:text-gray-700">
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="9" />
            <text x="8" y="16" fontSize="12" fill="currentColor">?</text>
          </svg>
          <span className="font-medium">Help Center</span>
        </div>
  
        <div className="flex items-center gap-2 cursor-pointer">
     
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Profile"
            className="w-8 h-8 rounded-full object-cover border border-gray-300"
          />
          <span className="font-medium text-gray-700">Brian F</span>
      
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
