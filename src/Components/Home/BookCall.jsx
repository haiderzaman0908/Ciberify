import React from 'react'

const BookCall = () => {
  return (
    <div className='
      font-[font1]
      relative
      cursor-pointer
      bg-[url("/Images/banner-BnoSmyOT.jpg")]
      bg-cover
      bg-center
      bg-no-repeat
      flex
      flex-col
      justify-center
      items-center
      text-center
      px-4 sm:px-8
      py-12 sm:py-20 lg:py-18
      overflow-hidden
    '>

      {/* Overlay */}
      <div className='absolute inset-0 bg-black/60 backdrop-blur-sm'></div>

      {/* Content */}
      <h1 className='
        relative z-10
        text-2xl sm:text-3xl lg:text-4xl
        font-bold
        text-white
      '>
        How <span className='text-[#AB581F]'>150 startups</span> automated.
      </h1>

      <h1 className='
        relative z-10
        text-2xl sm:text-3xl lg:text-4xl
        text-white
        py-3 sm:py-4
      '>
        Want to Know?
      </h1>

      <button className='
        relative z-10
        bg-white
        text-black
        hover:bg-primary
        hover:text-white
        transition-all
        duration-300
        rounded-md
        font-bold
        px-6 sm:px-8
        py-3
        mt-2
      '>
        Book a Call
      </button>

      {/* Decorative Image */}
      <img
        className='
          absolute
          bottom-0
          right-4 sm:right-10 lg:right-14
          w-24 sm:w-32 lg:w-auto
          opacity-80
        '
        src="/Images/network.svg"
        alt=""
      />

    </div>
  )
}

export default BookCall
