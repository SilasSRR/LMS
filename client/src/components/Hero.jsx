import React from 'react'
import Navbar from './navbar'
import { Search } from "lucide-react";
import { motion } from 'framer-motion';
import TrustedBy from './TrustedBy';

const Hero = () => {
  return (
    <div>
      <Navbar/>
      <br />  
      <section className="pt-24 py-12 bg-gradient-to-r from-cyan-100 to-blue-200 dark:bg-gray-900 text-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl font-bold text-center text-gray-800">
            Welcome to <span className="text-green-700">VidSetu</span>
          </h1>
        </motion.div>
        <p className="mt-3 text-lg md:text-xl text-gray-700 text-center italic">
          Discover your path. Explore top courses from a world of possibilities.
        </p><br /><br />

        {/* Search Box */}
        <div className="max-w-xl mx-auto mt-8">
          <form className="flex items-center shadow-lg rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Search for courses..."
              className="flex-grow h-14 p-4 rounded-l-full border-none shadow-black focus:outline-none focus:ring-2
               focus:ring-green-500 transition-all duration-300 text-gray-600 bg-white"
            />
            <button className="h-14 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-0 rounded-r-full font-semibold">
              <Search size={18} />
              Search
            </button>
          </form>
        </div>
        <br /><br /><br />
      </section>
      {/* Trusted By section */}
      <div className='text-center'>
        <TrustedBy/>
      </div>
    </div>
  )
}

export default Hero