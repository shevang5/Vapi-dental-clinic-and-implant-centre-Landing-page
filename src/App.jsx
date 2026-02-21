import React from 'react'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import ImplantSection from './components/ImplantSection'
import OurTeam from './components/OurTeam'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import Marquee2 from './components/Marquee2'


const App = () => {
  return (
    <div>
      <Hero/>
      <Marquee/>
      <About/>
      <Services/>
      <ImplantSection/>
      <Marquee2/>
      <OurTeam/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
