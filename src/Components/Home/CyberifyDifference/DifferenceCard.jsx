import React from 'react'

const DifferenceCard = (props) => {
  return (
    <div className='
      bg-white
      font-[font1]
      rounded-lg
      p-4 sm:p-6
      shadow-[0_4px_16px_rgba(0,0,0,0.06)]
      hover:shadow-xl
      transition-all
      duration-300
    '>
      <img className='rounded-lg w-full object-cover' src={props.img} alt="" />
      <h1 className='text-lg sm:text-[1.3rem] font-bold pt-4 sm:pt-8 pb-2'>{props.title}</h1>
      <p className='text-sm sm:text-[1.02rem]' style={{ wordSpacing: 3 }}>{props.desc}</p>
    </div>
  )
}

export default DifferenceCard
