import React from 'react'
import DropdownSingle from './DropdownSingle'

const Arr = [
  {text: 'Healthcare'},
  {text: 'Pharmaceuticals'},
  {text: 'E-Commerce'},
  {text: 'HIPAA Compliance'},
  {text: 'Education'},
  {text: 'Sports & Fitness'},
  {text: 'Telecommunications'},
  {text: 'Legal Industry'},
  {text: 'Banking Financial'},
  {text: 'Retail'},
  {text: 'Entertainment & Media'},
]

const DropdownIndustries = () => {
  return (
    <div className='bg-light w-120 p-4 shadow-sm rounded-[0.6rem] absolute top-full flex invisible lg:visible justify-between flex-wrap'>
      {Arr.map((items)=>{
        return <DropdownSingle
          image = {items.image}
          text = {items.text}
        />
      })}
    </div>
  )
}

export default DropdownIndustries
