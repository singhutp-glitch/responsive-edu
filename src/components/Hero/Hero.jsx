import React from "react";
import './Hero.css'
import darkArrow from '../../assets/dark-arrow.png'
const Hero=()=>{
    return (
        <div className="hero container">
            <div className="hero-text">
                <h1>Future of Simultaneous Learning</h1>
                <p>Unlock the future of education and workforce development to expand access to training, reach students wherever they are with our integrated learning platform.</p>
                <button className="btn">explore <img src={darkArrow} alt="" /></button>
            </div>
        </div>
    )
};

export default Hero