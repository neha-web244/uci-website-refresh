import React from 'react'
import ImageSection from './HomePage/ImageSection'
import HomeHelpSection from './HomePage/HomeHelpSection'
import PrincipleDPA from './HomePage/PrincipleDPA'
import OurTeam from './ourteam/OurTeam'
import ServiceCard from './HomePage/ServiceCard'
import NavbarTwo from './HomePage/NavbarTwo'

const Home = () => {
  return (
    <div>
    
      <ImageSection />
      <PrincipleDPA />
      <ServiceCard />
      <HomeHelpSection />
      <OurTeam />
    </div>
  )
}

export default Home
