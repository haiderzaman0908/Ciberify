import React from 'react'
import { Swiper,SwiperSlide } from 'swiper/react'
import "swiper/css";
import { Autoplay } from 'swiper/modules';

const ImgSlider = () => {
  return (
    <div className='w-[97%] m-auto py-6'>
  <Swiper
    modules={[Autoplay]}
    autoplay={{ delay: 0, disableOnInteraction: false }}
    speed={6000}
    loop={true}
    spaceBetween={30}

    breakpoints={{
      0: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      640: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 40,
      },
      1024: {
        slidesPerView: 5,
        spaceBetween: 100,
      },
    }}
  >
    <SwiperSlide>
      <img className='cursor-pointer grayscale hover:grayscale-0 transition duration-300 w-[97%] m-auto object-contain h-12 sm:h-14 lg:h-16'
           src="/Images/atlassian color B_W-01-BeULKsJi.svg" alt="" />
    </SwiperSlide>

    <SwiperSlide>
      <img className='cursor-pointer grayscale hover:grayscale-0 transition duration-300w-[97%] m-auto object-contain h-12 sm:h-14 lg:h-16'
           src="/Images/download (1).svg" alt="" />
    </SwiperSlide>

    <SwiperSlide>
      <img className='cursor-pointer grayscale hover:grayscale-0 transition duration-300 w-[97%] m-auto object-contain h-12 sm:h-14 lg:h-16'
           src="/Images/ecomemail-B9bIZ652.png" alt="" />
    </SwiperSlide>

    <SwiperSlide>
      <img className='cursor-pointer grayscale hover:grayscale-0 transition duration-300 w-[97%] m-auto object-contain h-12 sm:h-14 lg:h-16'
           src="/Images/jhonson_ color-01-CTSP8gnq.svg" alt="" />
    </SwiperSlide>

    <SwiperSlide>
      <img className='cursor-pointer grayscale hover:grayscale-0 transition duration-300w-[97%] m-auto object-contain h-12 sm:h-14 lg:h-16'
           src="/Images/legal master color-01-ED7Ol5Is.svg" alt="" />
    </SwiperSlide>
    
    <SwiperSlide>
      <img className='cursor-pointer grayscale hover:grayscale-0 transition duration-300 w-[97%] m-auto object-contain h-12 sm:h-14 lg:h-16'
           src="/Images/ecomemail-B9bIZ652.png" alt="" />
    </SwiperSlide>

  </Swiper>
</div>

  )
}

export default ImgSlider
