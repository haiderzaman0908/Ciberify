import React from 'react'
import LeftSingle from './LeftSingle'
import Image1 from '/Images/generative-ai-active.svg'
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

const color1 = 'var(--color-primary)';
const color2 = "transparent";
const textColor1 = "white";
const textColor2 = "black";
const Arr = [
    {img: Image1, title: "Generative AI", bgcolor: color1, color: textColor1},
    {img: Image2, title: "Computer Vision", bgcolor: color2, color: textColor2},
    {img: Image3, title: "Agentic AI", bgcolor: color2, color: textColor2},
    {img: Image4, title: "Mobile Applications", bgcolor: color2, color: textColor2},
    {img: Image5, title: "Web Applications", bgcolor: color2, color: textColor2},
    {img: Image6, title: "SaaS Applications", bgcolor: color2, color: textColor2},
    {img: Image7, title: "Predictive Analytics", bgcolor: color2, color: textColor2},
    {img: Image8, title: "Cloud Services", bgcolor: color2, color: textColor2},
    {img: Image9, title: "Custom Software", bgcolor: color2, color: textColor2},
    {img: Image10, title: "Quality Assurance", bgcolor: color2, color: textColor2},
    {img: Image11, title: "UI/UX Design", bgcolor: color2, color: textColor2},
    {img: Image12, title: "Staff Augmentation", bgcolor: color2, color: textColor2},
]

const ExecutionLeft = () => {
  return (
    <div className='
      flex flex-wrap
      gap-4
      w-full lg:w-1/2
    '>
      {Arr.map((items, index) =>{
        return <LeftSingle 
            key={index}
            img={items.img}
            title={items.title}
            bgcolor={items.bgcolor}
            color={items.color}
        />
      })}
    </div>
  )
}

export default ExecutionLeft
