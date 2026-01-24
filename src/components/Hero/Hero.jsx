import React from "react";
import './Hero.css'
import darkArrow from '../../assets/dark-arrow.png'
const Hero=()=>{
    return (
        <div className="hero container" id='hero'>
            <picture>
            <source
                media="(max-width: 480px)"
                srcSet="/hero-mobile.avif"
            />
            <img
                src="/hero-desktop.avif"
                alt="University campus"
                width="1920"
                height="1080"
                fetchpriority="high"
                decoding="async"
                loading="eager"
                className="hero-bg"
            />
            </picture>

            <div className="hero-text">
                <h1>Future of Simultaneous Learning</h1>
                <p>Unlock the future of education and workforce development to expand access to training, reach students wherever they are with our integrated learning platform.</p>
                <button className="btn">explore <img src={darkArrow} alt="" /></button>
            </div>
        </div>
    )
};

export default Hero