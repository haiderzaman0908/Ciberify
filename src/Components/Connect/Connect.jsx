import React from 'react'

const Connect = () => {
  return (
    <div className='font-[font1] bg-[#DE6104] w-[90%] sm:w-[70%] z-10 -bottom-80 absolute lg:-bottom-16 sm:-bottom-32 left-1/2 -translate-x-1/2 h-auto sm:h-68 m-auto rounded-3xl px-5 py-4 sm:px-7 flex flex-col sm:flex-row gap-8 sm:gap-28'>
      
      {/* Image */}
      <img 
        src="/Images/connectbanner-C7ANoXGr.svg" 
        className='w-full sm:w-[40%] h-auto sm:h-[110%] relative sm:-top-15 object-contain'
        alt="Connect Banner"
      />

      {/* Text + Input */}
      <div className='flex flex-col w-full sm:w-auto'>
        <h1 className='w-full sm:w-85 text-[1.2rem] sm:text-[25px] text-white py-4 sm:py-8'>
          Get Cyberify updates and book meetings to boost your business.
        </h1>

        <div className='relative w-full sm:w-80 mt-2 sm:mt-0'>
          <input 
            type="email" 
            placeholder="@enteryouremail" 
            className='bg-[#FF8122] text-white py-3 sm:py-4 w-full pl-6 rounded-4xl'
          />
          <button className='px-5 py-2 text-[0.85rem] sm:text-[0.9rem] bg-white rounded-4xl absolute sm:relative top-1.5 sm:-top-12 right-1.5 sm:-right-44 cursor-pointer text-[#FF7515]'>
            Connect Now
          </button>
        </div>
      </div>

    </div>
  )
}

export default Connect
