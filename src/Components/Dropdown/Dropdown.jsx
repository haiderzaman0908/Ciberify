import React from 'react'
import DropdownSingle from './DropdownSingle'
import Image1 from '/Images/generative-ai-inactive.svg'
import Image2 from '/Images/computer-vision-inactive.svg'
import Image3 from '/Images/ai-automations-inactive.svg'
import Image4 from '/Images/mobile-apps-inactive.svg'
import Image5 from '/Images/web-apps-inactive.svg'
import Image6 from '/Images/saas-apps-inactive.svg'
import Image7 from '/Images/predictive-analytics-inactive.svg'
import Image8 from '/Images/cloud-services-inactive.svg'
import Image9 from '/Images/custom-software-inactive.svg'
import Image10 from '/Images/qa-inactive.svg'
import Image11 from '/Images/ui-ux-design-inactive.svg'
import Image12 from '/Images/staff-augmentation-inactive.svg'

const Arr = [
  {image: Image1, text: "Generative AI"},
  {image: Image2, text: "Computer Vision"},
  {image: Image3, text: "Agentic AI"},
  {image: Image4, text: "Mobile Application"},
  {image: Image5, text: "Web Applications"},
  {image: Image6, text: "SaaS Applications"},
  {image: Image7, text: "Predictive Analytics"},
  {image: Image8, text: "Cloud Services"},
  {image: Image9, text: "Custom Software"},
  {image: Image10, text: "Quality Assurance"},
  {image: Image11, text: "UI/UX Design"},
  {image: Image12, text: "Staff Augmentation"},
]

const Dropdown = () => {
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

export default Dropdown
