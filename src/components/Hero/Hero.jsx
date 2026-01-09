import React from "react";
import './Hero.css'
import darkArrow from '../../assets/dark-arrow.png'
const Hero=()=>{
    return (
        <div className="hero container">
            <div className="hero-text">
                <h1>heading</h1>
                <p>paragrapgh</p>
                <button className="btn">explore <img src={darkArrow} alt="" /></button>
            </div>
        </div>
    )
};

export default Hero