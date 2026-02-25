import React from 'react'

const ExecutionRight = () => {
  return (
      <div className='
        w-full lg:w-1/2
        border-[0.05rem]
      border-[rgba(0,0,0,0.1)]
        rounded-lg
        p-5 sm:p-6
      '>
        <img className='w-full rounded-[10px]' src="/Images/generative-ai-banner.webp" alt="" />
        <h1 className='text-lg sm:text-xl pt-4 text-primary font-bold'>What is Generative AI?</h1>
        <p className='text-sm sm:text-base pt-3'>Generative AI is smart tech that creates content like text, images, <span className='[word-spacing:9px]'>music, or videos. It goes beyond answering questions by</span> generating new content based on your input.</p>
        <h1 className='text-[1.25rem] pt-3 text-primary font-bold'>How can Generative AI benefit my business?</h1>
        <p className='text-[1.02rem]'><span className='[word-spacing:8px]'>Generative AI supports your business by automating tasks,</span> <span className='[word-spacing:3px]'>enhancing creativity, improving efficiency, and providing smart </span>insights through data analysis to help you reach your goals.</p>
        <div className='flex justify-end gap-2 pt-6'>
            <button className='text-primary text-[0.9rem] px-4 py-1.5 border-[0.07rem] border-primary rounded-[7px]'>Explore More</button>
            <button className='bg-primary hover:bg-secondary  cursor-pointer rounded-[7px] text-[0.9rem] text-white px-4 py-1.5'>Schedule</button>
        </div>
      </div>
  )
}

export default ExecutionRight
