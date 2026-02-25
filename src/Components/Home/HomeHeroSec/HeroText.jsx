import React from 'react'

const HeroText = () => {
  return (
     <div className='font-[font1] px-4'>
      <div className='flex justify-center'>
        <h1 className='w-full sm:w-[90%] lg:w-[85%] text-3xl sm:text-4xl md:text-5xl lg:text-[4.69rem] font-extrabold leading-tight lg:leading-21 mt-9 lg:mt-12 text-center'>
          Boost Your Business
          <span className='text-primary'>
            {" "}Profits{" "}
            <span className='tracking-tight'>
              Threefold
            </span>
          </span>
          {" "}Using AI Solutions
        </h1>
      </div>

      <div className='flex justify-center'>
        <p className='
          text-sm sm:text-base
          pt-4
          w-full sm:w-[85%] lg:w-[90%]
          text-center
        '>
          We deliver AI solutions that boost your efficiency by 60%, 
          significantly easing your daily workload and accelerating your business success.
        </p>
      </div>

    </div>
  )
}

export default HeroText
