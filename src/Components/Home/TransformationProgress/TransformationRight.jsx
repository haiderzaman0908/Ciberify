import React from 'react'

const TransformationRight = () => {
  return (
    <div className='w-full lg:w-1/2 relative font-[font1] mt-6 lg:mt-0'>
      <img
        className='absolute -bottom-10 lg:-bottom-10 -right-10 w-1/3 sm:w-1/4 lg:w-1/3 h-auto -z-10'
        src="/Images/develpmentphasebgcolor-DJav_2Bp.png"
        alt=""
      />
      <button className='flex gap-2.5 items-center mt-8 text-primary px-4 mb-3 py-3.5 text-lg sm:text-[1.25rem] bg-[#FFE1CC] rounded-[0.6rem]'>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-move-right w-3 h-5" aria-hidden="true"><path d="M18 8L22 12L18 16"></path><path d="M2 12H22"></path></svg>
        <p>Expected outcome :</p>
      </button>
      <h1 className='font-bold text-[1.25rem] pb-5'>Up to 10+ AI Automation Solutions launched.</h1>
      <div className='flex flex-col gap-3'>
        <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full mt-1.5 bg-primary "></div>
            <p className='text-[#364153] text-sm sm:text-[1.03rem]'>We create plans that fit your business perfectly</p>
        </div>
        <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full mt-1.5 bg-primary "></div>
            <p className='text-[#364153] text-sm sm:text-[1.03rem]'>Build solutions that really solve your problems</p>
        </div>
        <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full mt-1.5 bg-primary "></div>
            <p className='text-[#364153] text-sm sm:text-[1.03rem]'>Deliver results you can see, fast</p>
        </div>
        <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full mt-1.5 bg-primary "></div>
            <p className='text-[#364153] text-sm sm:text-[1.03rem]'>Make it work smoothly across your teams</p>
        </div>
        <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full mt-1.5 bg-primary "></div>
            <p className='text-[#364153] text-sm sm:text-[1.03rem]'>Flexible enough for different needs</p>
        </div>
        <button className='bg-primary hover:bg-secondary cursor-pointer text-white px-3.5 py-2.5 mt-4 w-fit rounded-[0.4rem] text-[0.9rem]'>Get Solution</button>
       </div>
    </div>
  )
}

export default TransformationRight
