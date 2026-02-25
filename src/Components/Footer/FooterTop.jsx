import React from 'react'
import FooterBottom from './FooterBottom'

const FooterTop = () => {
  return (
    <div className='bg-[#FBFBFB]'>

      {/* Top Footer Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-x-10 pt-96 sm:pt-28 lg:pt-44 pb-10 w-[90%] mx-auto font-[font1]'>

        {/* Logo + Description */}
        <div>
          <img className="w-36 sm:w-44 lg:w-54 mb-3.5" src="/Images/logoheader.png" alt="Cyberify Logo" />
          <p className='text-[0.885rem]'>
            Cyberify creates smart AI and software solutions that help businesses grow, simplify work, and unlock new opportunities every day.
          </p>
          <div className='flex gap-2.5 mt-3.5'>
            {/* Facebook */}
            <svg className='bg-[#E5E7EB] hover:bg-primary hover:text-white rounded-full p-1.5 flex items-center justify-center text-2xl' xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
            {/* Instagram */}
            <svg className='bg-[#E5E7EB] hover:bg-primary hover:text-white rounded-full p-1.5 flex items-center justify-center text-2xl overflow-visible' xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
            </svg>
            {/* LinkedIn */}
            <svg className='bg-[#E5E7EB] hover:bg-primary hover:text-white rounded-full p-1.5 flex items-center justify-center text-2xl overflow-visible' xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect width="4" height="12" x="2" y="9"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </div>
        </div>
            {/* Services */}
            <div>
            <h1 className='font-bold text-[1.2rem]'>Services</h1>
            <ul className='flex flex-col gap-2 sm:gap-3 text-[0.9rem] mt-4'>
                <li className='hover:text-primary cursor-pointer'>Generative AI</li>
                <li className='hover:text-primary cursor-pointer'>Computer Vision</li>
                <li className='hover:text-primary cursor-pointer'>Agentic AI</li>
                <li className='hover:text-primary cursor-pointer'>Mobile Applications</li>
                <li className='hover:text-primary cursor-pointer'>Web Applications</li>
                <li className='hover:text-primary cursor-pointer'>SaaS Applications</li>
                <li className='hover:text-primary cursor-pointer'>Predictive Analytics</li>
                <li className='hover:text-primary cursor-pointer'>Cloud Services</li>
                <li className='hover:text-primary cursor-pointer'>Custom Software</li>
                <li className='hover:text-primary cursor-pointer'>Quality Assurance</li>
                <li className='hover:text-primary cursor-pointer'>UI/UX Design</li>
                <li className='hover:text-primary cursor-pointer'>Staff Augmentation</li>
            </ul>
            </div>

            {/* Industries */}
            <div>
            <h1 className='font-bold text-[1.2rem]'>Industries</h1>
            <ul className='flex flex-col gap-2 sm:gap-3 text-[0.9rem] mt-4'>
                <li className='hover:text-primary cursor-pointer'>Healthcare</li>
                <li className='hover:text-primary cursor-pointer'>Telecommunications</li>
                <li className='hover:text-primary cursor-pointer'>Pharmaceuticals</li>
                <li className='hover:text-primary cursor-pointer'>Legal Industry</li>
                <li className='hover:text-primary cursor-pointer'>E-Commerce</li>
                <li className='hover:text-primary cursor-pointer'>Banking Financial</li>
                <li className='hover:text-primary cursor-pointer'>HIPAA Compliance</li>
                <li className='hover:text-primary cursor-pointer'>Retail</li>
                <li className='hover:text-primary cursor-pointer'>Education</li>
                <li className='hover:text-primary cursor-pointer'>Entertainment & Media</li>
                <li className='hover:text-primary cursor-pointer'>Sports & Fitness</li>
            </ul>
            </div>

        {/* Contact */}
        <div>
          <h1 className='font-bold text-[1.2rem]'>Contact</h1>
          <div className='flex flex-col gap-2.5 text-[0.9rem] mt-4'>
            <div className='flex items-center gap-2'>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              </svg>
              <p>info@cyberify.co</p>
            </div>
            <div className='flex items-center gap-2'>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>
              </svg>
              <p>+92 324 1166844</p>
            </div>
            <div className='flex items-center gap-2'>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>
              </svg>
              <p>+44 770 4593899</p>
            </div>
            <div className='flex gap-2'>
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"></path>
                <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"></path>
                <path d="M18 22v-3"></path>
                <circle cx="10" cy="10" r="3"></circle>
              </svg>
              <p>Mubarak Villas, Bahadar Pur, Bosan Road Multan, Punjab</p>
            </div>
            <div className='flex gap-2'>
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"></path>
                <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"></path>
                <path d="M18 22v-3"></path>
                <circle cx="10" cy="10" r="3"></circle>
              </svg>
              <p>275 New North Road N1 7AA London United Kingdom</p>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <FooterBottom />

    </div>
  )
}

export default FooterTop
