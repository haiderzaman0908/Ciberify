import React from 'react'

const ExpandSingleCard = (props) => {
  return (
    <div className='flex flex-col h-full font-[font1] relative py-4 sm:py-5 w-full bg-white rounded-[0.6rem] shadow-[0_0px_10px_rgba(0,0,0,0.1)]'>
      
      {/* Image */}
      <img src={props.image} alt="" className='w-full h-auto object-cover rounded-t-[0.6rem]' />

      {/* Content */}
      <div className='px-4 sm:px-5 py-3 sm:py-4 flex flex-col grow relative'>
        <p className='bg-primary w-fit px-2 sm:px-2.5 py-1 my-2.5 text-[0.7rem] sm:text-[0.75rem] rounded-[0.9rem] text-white'>
          Generative AI
        </p>

        <h1 className='font-bold text-[1rem] sm:text-[1.05rem] line-clamp-2'>{props.title}</h1>
        <p className='text-[0.9rem] sm:text-[1rem] mb-2 pt-2 line-clamp-3'>{props.desc}</p>

        <button className='font-bold text-primary cursor-pointer hover:text-secondary mt-auto self-start text-[0.85rem] sm:text-[0.9rem]'>
          READ MORE
        </button>

        {/* Date Badge */}
        <div className='bg-[#FF4610] rounded-[0.4rem] absolute -top-52 lg:-top-57 left-4 sm:left-7 flex flex-col items-center px-4 sm:px-6 py-1.5 sm:py-2'>
          <h1 className='text-white font-bold text-[1.1rem] sm:text-[1.3rem]'>{props.date}</h1>
          <h2 className='text-white text-[0.65rem] sm:text-[0.7rem]'>{props.month}</h2>
        </div>
      </div>

    </div>
  )
}


export default ExpandSingleCard
