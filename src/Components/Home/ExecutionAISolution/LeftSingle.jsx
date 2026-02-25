import React from 'react'

const LeftSingle = (props) => {
  return (
    <div style={{backgroundColor: props.bgcolor, color: props.color}} className='
      flex items-center
      w-full sm:w-[48%]
      gap-3.5
      px-5 sm:px-7
      py-5 sm:py-6
      border-[0.05rem]
      border-[rgba(0,0,0,0.1)]
      rounded-lg
      transition-all
      cursor-pointer
      hover:-translate-y-1
      hover:bg-white
      hover:shadow-lg'
    >
      <div>
        <img src={props.img} alt="" />
      </div>
      <div>
        <h1>{props.title}</h1>
      </div>
    </div>
  )
}

export default LeftSingle
