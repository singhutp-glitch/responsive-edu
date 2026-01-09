import React from "react";
import NavBar from "./components/navBar/NavBar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Programs from "./components/Programs/programs.jsx";
import Title from "./components/Title/Title.jsx";
const App=()=>{

  return (
    <div>
      <NavBar/>
      <Hero/>
      <div className="container">
        <Title subTitle='our programs' title="what we offer" />
        <Programs/>
      </div>
    </div>
  )
};

export default App