'use client'

import React, { use } from 'react'
import Navbar from './components/navbar/Navbar'
import HeroContaxt from './components/landingPage/HeroContaxt'
import Card from './components/CardCarouselprent/Card'
import TempletCard from './components/CardCarouselprent/TempletCard'
import Flow from './components/Numberflow/Flow'
import SpacialCard from './components/CardCarouselprent/SpacialCard'
import AiInput from './components/CardCarouselprent/AiInput'
import ThemChange from './components/CardCarouselprent/ThemChange'
import Number from './components/Numberflow/Number'
import Hove from './components/HoverCard/Hove'
import CruserHover from './components/HoverCard/CruserHover'
import Fliper from './components/TextFliper/Fliper'
import TextScroll from './components/TextFliper/TextAnimation'
import TextAnimation from './components/TextFliper/TextAnimation'




const page = () => {
  return (
    <div>
      <Navbar />
      <HeroContaxt />
      <Card />
      <TempletCard />
  <Flow />
  <SpacialCard />
  <AiInput />
  <ThemChange />
 <Number />
 <TextAnimation />
 <Hove />
 <Fliper />
 <CruserHover />
    </div>
  )
}

export default page



  // style={{
  //       display: "flex",
  //       justifyContent: "space-between",
  //       alignItems: "center",
  //       padding: "10px",
        
  //     }}