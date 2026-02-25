import React from 'react'
import TransformationLeft from './TransformationLeft'
import TransformationRight from './TransformationRight'

const TransformationMain = () => {
  return (
    <div className='
      flex flex-col lg:flex-row
      w-[87%]
      lg:w-[92%]
      gap-6 sm:gap-10 lg:gap-16
      m-auto
      mb-20
      border-t border-r rounded-lg
      bg-white
      border-[rgba(0,0,0,0.1)]
      overflow-hidden
    '>
      <TransformationLeft />
      <TransformationRight />
    </div>
  )
}

export default TransformationMain
