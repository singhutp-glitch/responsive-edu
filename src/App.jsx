import React, { lazy, Suspense, useState } from "react";
import NavBar from "./components/navBar/NavBar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Title from "./components/Title/Title.jsx";



const Programs=lazy(()=>import("./components/Programs/programs.jsx"));
const About=lazy(()=>import("./components/About/About.jsx"));
const Campus=lazy(()=>import("./components/Campus/Campus.jsx"));
const Testimonials=lazy(()=>import("./components/Testimonials/Testimonials.jsx"));
const Contact=lazy(()=>import("./components/Contact/Contact.jsx"));
const Footer=lazy(()=>import("./components/Footer/Footer.jsx"));
const VideoPlayer=lazy(()=>import("./components/VideoPlayer/VideoPlayer.jsx"));

const App=()=>{
  const [playerVisibility,setPlayerVisibility]=useState(false);

  return (
    <div>
      <NavBar/>
      <Hero/>
      <Suspense fallback={null}>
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

      </Suspense>
    </div>
  )
};

export default App