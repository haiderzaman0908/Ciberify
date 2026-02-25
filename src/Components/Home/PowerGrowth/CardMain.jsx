import React from 'react'
import PowerCard from './PowerCard'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import 'swiper/css'
import Image1 from '/Images/ecomemail.png'
import Image2 from '/Images/ebook-generation-01.png'
import Image3 from '/Images/black-box-icon.png'
import Image4 from '/Images/reporting_agent.png'
import Image5 from '/Images/product_comparisan.png'
import Image6 from '/Images/cloudBlueprint.png'
import Image7 from '/Images/educonnect.png'


const Arr = [
    {image: Image1, desc: "Boost your online store's sales with personalized, automated emails that effectively engage and convert customers.", impact1: "Increases customer engagement and repeat purchases", impact2: "Boosts sales with targeted email campaigns", impact3: "Builds brand loyalty through personalized messaging"},
    {image: Image2, desc: "Discover, read, and share unlimited eBooks anytime, anywhere with our easy-to-use digital platform.", impact1: "Provides instant access to countless digital books", impact2: "Encourages reading with interactive, user-friendly features", impact3: "Saves space and money with digital formats"},
    {image: Image3, desc: "BlakBox helps you track, analyze, and optimize performance with smart, data-driven insights and tools.", impact1: "Enhances decision-making with real-time data", impact2: "Improves performance through smart analytics", impact3: "Identifies issues before they become problems"},
    {image: Image4, desc: "Reporting Agent simplifies data collection and delivers clear, accurate reports for smarter business decisions every time.", impact1: "Automates reporting with accurate real-time data", impact2: "Saves time through streamlined report generation", impact3: "Supports smarter decisions with clear insights"},
    {image: Image5, desc: "The Product Comparison Extension enables users to easily compare features, prices, and reviews, making more informed purchasing decisions.", impact1: "Simplifies decision-making with side-by-side comparisons", impact2: "Saves time by showing key product differences", impact3: "Increases confidence in purchase choices made"},
    {image: Image6, desc: "CloudBlueprint transforms cloud planning from weeks to minutes, generating comprehensive AWS and Azure deployment plans instantly for development teams.", impact1: "Generate complete infrastructure plans in under 5 minutes.", impact2: "Built-in checklists ensure that regulatory requirements are addressed from the outset.", impact3: "Support for AWS, Azure, GCP, and major cloud providers."},
    {image: Image7, desc: "Make education simple and engaging for everyone. The EduConnect Platform connects students, parents, teachers, and administrators in one easy-to-use system, helping children learn more effectively while keeping everyone informed and involved.", impact1: "Students practice through fun puzzles and quizzes", impact2: "Parents track progress instantly", impact3: "Teachers create and manage assessments in minutes"},
]

const CardMain = () => {
  return (
    <div className='w-full pt-14'>
      <Swiper
        spaceBetween={20} // smaller space on mobile
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 20 }, // sm
          768: { slidesPerView: 2, spaceBetween: 25 }, // md
          1024: { slidesPerView: 2, spaceBetween: 30 }, // lg
          1280: { slidesPerView: 2, spaceBetween: 35 }, // xl
        }}
        autoHeight={true}
      >
        {Arr.map((items, index) => (
          <SwiperSlide key={index}>
            <PowerCard
              image={items.image}
              desc={items.desc}
              impact1={items.impact1}
              impact2={items.impact2}
              impact3={items.impact3}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardMain
