import React from 'react'
import Success from '../Components/Home/HomeHeroSec/Success'
import HeroImages from '../Components/Home/HomeHeroSec/HeroImages'
import HeroText from '../Components/Home/HomeHeroSec/HeroText'
import Scheduleconsultation from "../Components/Home/ScheduleConsultation/Scheduleconsultation";
import ImgSlider from '../Components/Home/ImgSlider';
import ExecutionMain from '../Components/Home/ExecutionAISolution/ExecutionMain';
import BreakingText from '../Components/Home/BreakingBariers/BreakingText';
import BreakingGrid from '../Components/Home/BreakingBariers/BreakingGrid';
import BookCall from '../Components/Home/BookCall';
import TransformationText from '../Components/Home/TransformationProgress/TransformationText';
import TransformationMain from '../Components/Home/TransformationProgress/TransformationMain';
import DifferenceLeft from '../Components/Home/CyberifyDifference/DifferenceLeft';
import DifferenceRight from '../Components/Home/CyberifyDifference/DifferenceRight';
import ToolsText from '../Components/Home/Tools/ToolsText';
import Tools from '../Components/Home/Tools/Tools';
import PowerLeft from '../Components/Home/PowerGrowth/PowerLeft';
import PowerRight from '../Components/Home/PowerGrowth/PowerRight';
import CardMain from '../Components/Home/PowerGrowth/CardMain';
import TextLeft from '../Components/Home/Testemonials/TestemonialText/TextLeft';
import TextRight from '../Components/Home/Testemonials/TestemonialText/TextRight';
import Gridmain from '../Components/Home/Testemonials/TestemonialGrid/Gridmain';
import ExpandLeft from '../Components/Home/ExpandCapabilities/ExpandLeft';
import ExpandRight from '../Components/Home/ExpandCapabilities/ExpandRight';
import ExpandGrid from '../Components/Home/ExpandCapabilities/ExpandGrid';
import Connect from '../Components/Connect/Connect.jsx';

const Home = () => {
  return (
    <div>
      <div className="bg-[#FEFEFE] pb-40">
        <div className="animate-fade-up transition-all bg-[url('/Images/herobackgroundImg.png')] bg-contain bg-no-repeat bg-top">
          <Success />
          <HeroImages />
          <HeroText />
        </div>
      </div>
      <Scheduleconsultation /> 
      <ImgSlider />
      <ExecutionMain /> 
      <div className='bg-[#FBFBFB] py-12'>
        <BreakingText />
        <BreakingGrid />
      </div>
      <BookCall />
      <div className='relative'>
        <img className="w-[40%] absolute top-0 right-0 object-cover" src="/Images/herobackgroundImg.png" alt="" />
        <TransformationText />
        <TransformationMain />
      </div>
      <div className='
        relative
        flex flex-col lg:flex-row
        gap-8 lg:gap-10
        w-[87%] lg:w-[92%]
        pb-16
        m-auto
      '>
        <DifferenceLeft />
        <DifferenceRight />
      </div>
      <div className='bg-[#EDEBEB]'>
        <div className='hidden lg:block relative h-[110vh] bg-[url("/Images/orbit.svg")] bg-cover '>
          <ToolsText />
          <Tools />
        </div>
      </div>
      <div className='w-[90%] m-auto py-14'>
        <div className='flex justify-between items-center'>
          <PowerLeft />
          <PowerRight />
        </div>
        <div>
          <CardMain />
          <button className='bg-primary hover:bg-secondary cursor-pointer text-white px-5 py-2 mt-4 w-fit rounded-[0.4rem] font-[font1] text-[0.85rem]'>All Case Studies</button>
        </div>
      </div>
        <div className='bg-[#FBFBFB] px-4 mb-56 sm:px-8 lg:px-14 py-10 sm:py-14'>
          <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:gap-0'>
            <ExpandLeft />
            <ExpandRight />
          </div>
          <ExpandGrid />
        </div>
        <div className='relative'>
          <Connect />
        </div>
    </div>
    
    
  )
}

export default Home
