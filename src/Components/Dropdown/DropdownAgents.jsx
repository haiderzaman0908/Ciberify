import React from 'react'
import DropdownSingle from './DropdownSingle'

const Arr = [
  {text: 'Calling Agent'},
  {text: 'Legal Assistant'},
  {text: 'Document Analyzer'},
  {text: 'Image Generation'},
  {text: 'Email Automation'},
  {text: 'Sales Analyst'},
  {text: 'Scraping Automation'},
  {text: 'PDF Generator'},
  {text: 'Customer Support'},
  {text: 'E-Commerce Bots'},
  {text: 'Leads Automation'},
  {text: 'LawLedger'}
]

const DropdownAgents = () => {
  return (
    <div className='bg-light invisible lg:visible w-120 p-4 shadow-sm rounded-[0.6rem] absolute top-full flex justify-between flex-wrap'>
      {Arr.map((items)=>{
        return <DropdownSingle
          image = {items.image}
          text = {items.text}
        />
      })}
    </div>
  )
}

export default DropdownAgents
