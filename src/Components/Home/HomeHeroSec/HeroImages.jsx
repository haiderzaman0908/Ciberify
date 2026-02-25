import React from 'react'

const HeroImages = () => {
  return (
    <div className='flex justify-center mt-7 px-4'>
      
      <div className='flex justify-center items-center font-[font1] 
        rounded-full 
        w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16
        bg-[#F3F4F6] 
        border-2 border-amber-50
        transition-all duration-300 hover:scale-110 z-10
      '>
        <p className='text-xs sm:text-sm'>+50</p>
      </div>

      <img className='rounded-full 
        w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 
        border-2 -ml-3 sm:-ml-4 
        transition-all duration-300 hover:scale-110 z-10
        border-amber-50' src="/Images/avatar1.jpg" alt="" />

      <img className='rounded-full 
        w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 
        border-2 -ml-3 sm:-ml-4 
        transition-all duration-300 hover:scale-110 z-10
        border-amber-50' src="/Images/avatar2.jpg" alt="" />

      <img className='rounded-full 
        w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 
        border-2 -ml-3 sm:-ml-4 
        transition-all duration-300 hover:scale-110 z-10 
        border-amber-50' src="/Images/avatar3.jpg" alt="" />

      <img className='rounded-full 
        w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 
        border-2 -ml-3 sm:-ml-4 
        transition-all duration-300 hover:scale-110 z-10 
        border-amber-50' src="/Images/avatar4.jpg" alt="" />

    </div>
  )
}

export default HeroImages
