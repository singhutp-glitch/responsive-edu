import React, { useEffect, useState } from "react";
import './NavBar.css';
import logo from '../../assets/logo.png';

const NavBar=()=>{
    const [sticky,setSticky]=useState(false);

    useEffect(()=>{
        window.addEventListener('scroll',()=>{
            window.scrollY>50 ? setSticky(true):setSticky(false);
        })
    },[])

    return (
        <nav className={`container ${sticky?'dark-nav':''}`}>
            <img src={logo} alt="" className="logo" />
            <ul>
                <li>Home</li>
                <li>Programs</li>
                <li>Home</li>
                <li>Home</li>
                <li>Home</li>
                <li><button className="btn">Contact</button></li>
            </ul>
        </nav>
    )
};

export default NavBar