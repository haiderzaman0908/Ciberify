import React from 'react'

const TextRight = () => {
  return (
    <div>
      <div className='flex justify-start lg:justify-end gap-2.5'>
        <button className='h-10 w-12 sm:h-12 sm:w-12 rounded-full px-3.5 border-[0.15rem] text-[#ffc399] border-[#ffc399]'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left w-5 h-5" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg></button>
        <button className='h-10 w-12 sm:h-12 sm:w-12 rounded-full px-3.5 border-[0.15rem] text-primary border-primary hover:bg-primary hover:text-white'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-5 h-5" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></button>
      </div>
    </div>
  )
}

export default TextRight
