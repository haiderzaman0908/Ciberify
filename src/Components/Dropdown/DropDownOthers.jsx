import React from 'react'
import DropdownSingle from './DropdownSingle'

const Arr = [
  {text: 'Insights'},
  {text: 'News'},
  {text: 'Careers'},
  {text: 'Gallery'},
  {text: 'Privacy Policy'},
  {text: 'Terms and Conditions'},
]


const DropDownOthers = () => {
  return (
    <div className='bg-light w-62 p-4 shadow-sm rounded-[0.6rem] absolute top-full flex flex-col invisible lg:visible justify-between flex-wrap'>
      {Arr.map((items)=>{
        return <DropdownSingle
          image = {items.image}
          text = {items.text}
        />
      })}
    </div>
  )
}

export default DropDownOthers
