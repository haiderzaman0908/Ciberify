import React from 'react'

const BreakingCard = (props) => {
  return (
    <div className='
      bg-white
      font-[font1]
      px-6 sm:px-7
      py-6 sm:py-8
      rounded-xl
      shadow-[0_4px_16px_0_rgba(0,0,0,0.06)]
      hover:shadow-2xl
      hover:-translate-y-2
      transition-all
      duration-300
    '>
      <h1 className='text-[1.25rem] lg:w-[95%] leading-6 text-primary font-bold'>{props.title}</h1>
      <p className='text-[1rem] leading-5 pt-2'>{props.desc}</p>
    </div>
  )
}

export default BreakingCard
