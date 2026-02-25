import React from 'react'

const FooterBottom = () => {
  return (
    <div className='font-[font1] w-[90%] m-auto border-t-[0.01rem] border-[rgba(0,0,0,0.1)] py-6 flex justify-between'>
        <div>
            <p className='text-[0.9rem]'>© 2025 cyberify. All rights reserved.</p>
        </div>
        <div>
            <ul className='flex gap-5 text-[0.9rem]'>
                <li>Case studies</li>
                <li>Industries</li>
                <li>Contact</li>
            </ul>
        </div>
    </div>
  )
}

export default FooterBottom
