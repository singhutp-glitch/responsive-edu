import React from "react";
import './About.css'
import aboutImg from '../../assets/about.avif'
import playicon from '../../assets/play-icon.png'
const About=({setPlayerVisibility})=>{

    return (
        <div className="about" id='about'>
            <div className="leftAbout">
                <img src={aboutImg} alt="" className="about-img" />
                <img src={playicon} alt="" className="play-icon" onClick={()=>{
                    setPlayerVisibility(true);
                }}/>
            </div>
            <div className="rightAbout">
                <h3>ABOUT UNIVERSITY</h3>
                <h2>Lorem ipsum dolor sit amet.</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit inventore expedita vero velit quasi. Ab aliquam provident deleniti reprehenderit alias neque non officiis pariatur obcaecati ullam, explicabo error, accusamus numquam libero atque inventore deserunt!</p>
                
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit inventore expedita vero velit quasi. Ab aliquam provident deleniti reprehenderit alias neque non officiis pariatur obcaecati ullam, explicabo error, accusamus numquam libero atque inventore deserunt!</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit inventore expedita vero velit quasi. Ab aliquam provident deleniti reprehenderit alias neque non officiis pariatur obcaecati ullam, explicabo error, accusamus numquam libero atque inventore deserunt!</p>
            </div>
        </div>
    )
};

export default About