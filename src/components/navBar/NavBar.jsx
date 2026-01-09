import React from "react";
import './NavBar.css';
import logo from '../../assets/logo.png';

const NavBar=()=>{

    return (
        <nav className="container">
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