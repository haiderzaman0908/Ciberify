import React, { useState } from 'react'
import HeaderMenu from './headerMenu'

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className='flex items-center font-[font1] justify-between bg-white px-6 lg:px-11 py-4 sticky top-0 z-40'>
      <div className='w-28 lg:w-[11%]'>
        <img className='w-full' src="/Images/logoheader.png" alt="" />
      </div>
      <div className='hidden lg:block'>
        <HeaderMenu />
      </div>
      <div className='hidden lg:block'>
        <button className='bg-primary hover:bg-secondary cursor-pointer rounded-md text-sm text-white px-4 py-3'>
          Schedule a Consultation
        </button>
      </div>
      <div className='lg:hidden'>
        <button onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>
      {menuOpen && (
        <div className='absolute top-full left-0 w-full bg-white shadow-md p-6 lg:hidden'>
          <HeaderMenu />
          <button className='mt-4 w-full bg-primary hover:bg-secondary cursor-pointer text-white py-3 rounded-md'>
            Schedule a Consultation
          </button>
        </div>
      )}

    </div>
  )
}

export default Header
