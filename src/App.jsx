import React, { useState } from "react";
import NavBar from "./components/navBar/NavBar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Programs from "./components/Programs/programs.jsx";
import Title from "./components/Title/Title.jsx";
import About from "./components/About/About.jsx";
import Campus from "./components/Campus/Campus.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import VideoPlayer from "./components/VideoPlayer/VideoPlayer.jsx";
const App=()=>{
  const [playerVisibility,setPlayerVisibility]=useState(false);

  return (
    <div>
      <NavBar/>
      <Hero/>
      <div className="container">
        <Title subTitle='our programs' title="what we offer" />
        <Programs/>
        <About setPlayerVisibility={setPlayerVisibility}/>
        <Title subTitle='gallery' title='campus photos'/>
        <Campus/>
        <Title subTitle='testimonials' title='what students say'/>
        <Testimonials />
        <Title subTitle='contact us' title='get in touch'/>
        <Contact/>
        <Footer/>
      </div>
      <VideoPlayer playerVisibility={playerVisibility} setPlayerVisibility={setPlayerVisibility}/>
    </div>
  )
};

export default App