import React from 'react'
import DifferenceCard from './DifferenceCard'
import Image1 from '/Images/1.webp'
import Image2 from '/Images/2.webp'
import Image3 from '/Images/3.webp'
import Image4 from '/Images/4.webp'

const Arr = [
    {img: Image1, title: "Practical AI for real-world use", desc: "We partner with you from initial strategy and design to deployment and ongoing optimization, ensuring your AI solution continuously evolves and delivers lasting value throughout your entire journey."},
    {img: Image2, title: "End-to-End Development & Support", desc: "We use the latest AI, machine learning, & automation technologies to build reliable, smart solutions that adapt and grow with your business, helping you stay competitive and succeed in a fast-changing world."},
    {img: Image3, title: "Latest Tech Innovations", desc: "We prioritize protecting your data and strictly follow industry regulations to ensure your business stays safe and trustworthy. This lets you focus on what matters most—growing your business confidently and securely."},
    {img: Image4, title: "Built for Safety & Trust", desc: "We prioritize protecting your data and strictly follow industry regulations to ensure your business stays safe and trustworthy. This lets you focus on what matters most—growing your business confidently and securely."}
]

const DifferenceRight = () => {
  return (
    <div className='
      w-full lg:w-[47%]
      flex flex-col gap-6
      mt-6 lg:mt-0
    '>
      {Arr.map((items, index)=>{
        return <DifferenceCard 
            key={index}
            img={items.img}
            title={items.title}
            desc={items.desc}
        />
      })}
    </div>
  )
}

export default DifferenceRight
