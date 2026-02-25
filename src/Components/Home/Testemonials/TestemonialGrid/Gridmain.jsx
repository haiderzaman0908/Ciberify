import React from 'react'
import SingleTestemonial from './SingleTestemonial'
import { SwiperSlide, Swiper } from 'swiper/react'

const Arr = [
    {authorName: "Rafael Chemtob", role: "President, Vanilla Voice AI", review: "Cyberify has delivered the platform on time and within budget, and they're...", company: "Information technology"},
    {authorName: "Hekima Havard", role: "VP of Product Management, Mikeze Labs", review: "Cyberify has completed the project on time and within scope. The client...", company: "IT Services"},
    {authorName: "John Wachira", role: "CEO, Software Co", review: "Cyberify delivered a functional app based on the user's journey. Moreover, the...", company: "Software"},
    {authorName: "Hauke Kay Pless", role: "CEO, DHN digital", review: "Cyberify's work has resulted in precise and reliable solutions. The platform runs...", company: "Software"},
    {authorName: "Abdul Manan", role: "MD, Bam group", review: "The project is ongoing, and Cyberify meets the client's expectations. The team...", company: "Advertising & Marketing"},
    {authorName: "Dave Wilson", role: "CEO, iT360", review: "Cyberify has completed all apps according to the client's specifications. The tracking...", company: "IT Services"},
    {authorName: "Steven Petrov", role: "CEO, Advanced Economic Solutions", review: "Cyberify has delivered a functional prototype on time. The team demonstrates extensive...", company: "Software"},
    {authorName: "Anonymous", role: "CEO, Financial Services Company", review: "Thanks to Cyberify's efforts, the client received a high-quality website and AI...", company: "Financial Services"}, 
    {authorName: "Alper Tayfur", role: "Project Manager, Awish", review: "Cyberify successfully achieved the project's goals and provided quick responses via in-person...", company: "Software"},
    {authorName: "James Cronan", role: "Managing Director, Consulting Company", review: "Cyberify has successfully delivered a fully functional app with all the necessary...", company: "Consulting"},
    {authorName: "Mike Wojciak", role: "Founder, FixMyRV.ai", review: "Cyberify successfully delivered the project on time and according to the client's...", company: "Advertising & Marketing"}
]

const Gridmain = () => {
  return (
    <div className='pt-14'>
      <Swiper
        breakpoints={{
          640: { slidesPerView: 1.2, spaceBetween: 15 },   // sm
          768: { slidesPerView: 2, spaceBetween: 20 },     // md
          1024: { slidesPerView: 3, spaceBetween: 25 },    // lg
          1280: { slidesPerView: 3.2, spaceBetween: 25 },  // xl
        }}
      >
        {Arr.map((items, index) => (
          <SwiperSlide key={index}>
            <SingleTestemonial
              authorName={items.authorName}
              role={items.role}
              review={items.review}
              company={items.company}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Gridmain
