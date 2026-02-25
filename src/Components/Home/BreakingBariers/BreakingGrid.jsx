import React from 'react'
import BreakingCard from './BreakingCard'

const Arr = [
    {title: "Time-Consuming Manual Tasks", desc: "Time-Consuming Manual Tasks Repetitive work drains your team’s energy and slows down progress."},
    {title: "Lack of Real-Time Information", desc: "Without timely data, making smart decisions becomes difficult."},
    {title: "Managing Increased Workloads", desc: "Handling more work with the same team leads to burnout."},
    {title: "Staying Competitive in a Rapid Market", desc: "Constant changes make it hard to keep up with competitors."},
    {title: "Overwhelming Data Without Clear Insights", desc: "Large volumes of data make decision-making confusing & slow."},
    {title: "Inefficient Processes and Workflows", desc: "Disorganized workflows cause delays, errors, and lost opportunities."}

]

const BreakingGrid = () => {
  return (
    <div className='
      w-[90%]
      m-auto
      mt-5
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      gap-8
    '>
      {Arr.map((items, index)=>{
        return <BreakingCard 
            key={index}
            title={items.title}
            desc={items.desc}
        />
      })}
    </div>
  )
}

export default BreakingGrid
