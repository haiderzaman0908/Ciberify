import React from 'react'
import ExpandSingleCard from './ExpandSingleCard'
import { SwiperSlide, Swiper } from 'swiper/react'
import Image1 from '/Images/human_ai_blog_image.jpg'
import Image2 from '/Images/Expensivemistakes.jpeg'
import Image3 from '/Images/ai_for_travel.png'
import Image4 from '/Images/ecommerce_with_ai_chat_bot.png'
import Image5 from '/Images/ecommerce_with_voice_ai.jpg'
import Image6 from '/Images/generative_ai_in_health_care.jpg'
import Image7 from '/Images/ai_saas_with_text.png'
import Image8 from '/Images/Hand__1_.jpg'
import Image9 from '/Images/eduplatform_case_study__1_.jpg'

const Arr = [
    {
        image: Image1,
        title: "Human Vs Human with A1", 
        desc: "The Future of Workplace Productivity", 
        date: "7", 
        month: "NOV"
    },
    {
        image: Image2,
        title: "3 Expensive Mistakes Companies Make When Adopting New Technology",
        desc: "How to Avoid Them",
        date: "1",
        month: "NOV"
    },
    {
        image: Image3,
        title: "AI Solutions for Tourism Agencies",
        desc: "Transforming Travel in 2025",
        date: "1",
        month: "NOV"
    },
    {
        image: Image4,
        title: "Why Your E Commerce Store Needs AI Chatbots This Holiday Season",
        desc: "Before Your Competitors Beat You to It",
        date: "1",
        month: "NOV"
    }, 
    {
        image: Image5,
        title: "Voice Agents in E-commerce",
        desc: "What You Need to Know in 2025",
        date: "20",
        month: "NOV"
    },
    {
        image: Image6,
        title: "How Generative AI Transforms Healthcare Delivery",
        desc: "Faster Diagnoses, Smarter Decisions, and Scalable Success for B2B Providers",
        date: "14",
        month: "NOV"
    },
    {
        image: Image7,
        title: "5 AI Trends Hitting B2B SaaS in 2026",
        desc: "Development & Network Innovations Shaping the Future",
        date: "1",
        month: "NOV"
    }, 
    {
        image: Image8,
        title: "Multi Agents AI Is Already Running Your Competitors' Operations",
        desc: "How Businesses Are Automating at Scale with Multi-Agent Systems",
        date: "1",
        month: "NOV"
    },
    {
        image: Image9,
        title: "AI Solutions Transforming Education in 2026",
        desc: "From Concept To Classroom Reality",
        date: "1",
        month: "NOV"
    },
]

const ExpandGrid = () => {
  return (
    <div className='pt-12 sm:pt-16 m-auto overflow-hidden'>
      <Swiper
        breakpoints={{
          640: { slidesPerView: 1.2, spaceBetween: 15 },   // sm
          768: { slidesPerView: 2, spaceBetween: 20 },     // md
          1024: { slidesPerView: 3, spaceBetween: 25 },    // lg
        }}
        className='overflow-visible'
        wrapperClass='items-stretch'
      >
        {Arr.map((items, index) => (
          <SwiperSlide key={index} className='h-auto flex'>
            <ExpandSingleCard
              image={items.image}
              title={items.title}
              desc={items.desc}
              date={items.date}
              month={items.month}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ExpandGrid
