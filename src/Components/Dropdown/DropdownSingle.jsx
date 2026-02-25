import React from 'react'

const DropdownSingle = (props) => {
  return (
      <div className='flex w-54.5 gap-1.5 mb-2 bg-white border border-[rgba(0,0,0,0.2)] rounded-[0.4rem] px-1.5 py-2 items-center'>
        <img className='w-5' src={props.image} alt="" />
        <h2 className='text-dark'>{props.text}</h2>
      </div>
  )
}

export default DropdownSingle
