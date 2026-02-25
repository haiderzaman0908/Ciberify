import React from 'react'
import ExecutionText from './ExecutionText'
import ExecutionLeft from './ExecutionLeft'
import ExecutionRight from './ExecutionRight'

const ExecutionMain = () => {
  return (
    <div>
      <ExecutionText />
      <div className='
        flex flex-col lg:flex-row
        gap-2
        px-4 sm:px-8 lg:px-12
        py-10
        font-[font1]
      '>
        <ExecutionLeft />
        <ExecutionRight />
      </div>
    </div>
  )
}

export default ExecutionMain
