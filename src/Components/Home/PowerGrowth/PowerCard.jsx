import React from 'react'

const PowerCard = (props) => {
  return (
    <div className='font-[font1] w-full flex flex-col md:flex-row gap-5 bg-white shadow-[0px_0px_10px_rgba(0,0,0,0.1)] px-4 md:px-6 py-6 md:py-8 rounded-[0.8rem]'>
      
      <div className='w-full md:w-[45%]'>
        <img className='w-full md:w-[75%] object-contain' src={props.image} alt="" />
        <p className='pt-3'>{props.desc}</p>
        <button className='bg-primary hover:bg-secondary cursor-pointer text-white px-3.5 py-2 mt-4 w-fit rounded-[0.6rem] text-[0.83rem]'>
          Read More
        </button>
      </div>
      
      <div className='w-full md:w-[55%] bg-[#F2EFEF] px-4 md:px-5.5 py-4 md:py-6 rounded-[0.6rem] mt-5 md:mt-0'>
        <h1 className='font-bold text-[1.2rem] pb-2.5'>Impact:</h1>
        <div className='flex flex-col gap-2'>
          {[props.impact1, props.impact2, props.impact3].map((impact, i) => (
            <div key={i} className='flex gap-2'>
              <div className='w-2 h-2 rounded-full mt-1.5 bg-primary'></div>
              <p className='text-[0.9rem] w-[95%]'>{impact}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}


export default PowerCard
