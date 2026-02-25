import React from 'react'

const Scheduleconsultation = () => {
  return (
    <div className='px-4'>

      {/* CTA Box */}
      <div
        className="
        flex flex-col lg:flex-row
        items-center lg:items-center
        justify-center lg:justify-between
        text-center lg:text-left
        gap-6 lg:gap-0
        font-[font1]
        w-full lg:w-[70%]
        -mt-10 lg:-mt-20
        px-6 sm:px-10 lg:px-20
        py-8 lg:py-10
        bg-[url('/Images/schedule.svg')]
        bg-center bg-no-repeat bg-cover
        rounded-2xl lg:rounded-3xl
        m-auto
        shadow-[0_10px_20px_rgba(0,0,0,0.1)]
        "
      >

        <h2 className='
          text-xl sm:text-2xl lg:text-[1.6rem]
          w-full lg:w-[60%]
          font-semibold
        '>
          Unlock <span className='text-primary'>efficiency &</span> Comfortability?
        </h2>

        <button className='
          bg-primary
          hover:bg-secondary
          cursor-pointer
          w-full sm:w-auto
          font-bold
          rounded-md
          text-sm
          text-white
          px-6 py-3
        '>
          SCHEDULE A CONSULTATION
        </button>

      </div>

      {/* Bottom Heading */}
      <div className='py-12 lg:py-20'>
        <h1 className='
          text-center
          font-[font1]
          font-bold
          text-base sm:text-lg lg:text-[1.3rem]
          px-4
            animate-fade-up
        '>
          <span className='text-primary'>Startups to Enterprises,</span>
          {" "}Cyberify delivers AI solutions trusted by many.
        </h1>
      </div>

    </div>
    
  )
}

export default Scheduleconsultation
