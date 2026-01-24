import React, { useEffect, useState } from "react";
import './NavBar.css';
import logo from '../../assets/logo.png';

import menuIcon from '../../assets/menu-icon.png';

const NavBar=()=>{
    const [sticky,setSticky]=useState(false);
    const [mobileMenu,setMobileMenu]= useState(false);

    useEffect(()=>{
        window.addEventListener('scroll',()=>{
            window.scrollY>50 ? setSticky(true):setSticky(false);
        })
    },[])

    useEffect(() => {
        document.body.style.overflow = mobileMenu ? "hidden" : "";
    }, [mobileMenu]);


    const toggleMenu=()=>{
        mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
    }
    const closeMenu=()=>{
        if(mobileMenu) setMobileMenu(false);
    }
    

    return (
        <>
         {mobileMenu&& <div className="back-drop" onClick={closeMenu}></div>}   
            <nav className={`container ${sticky?'dark-nav':''}`}>
                <img src={logo} alt="" className="logo" />
                <ul className={mobileMenu?'':'hide-mobile-menu'} >
                    <li><a href='#hero' >Home</a></li>
                    <li><a href='#programs' >Program</a></li>
                    <li><a href='#about'>About</a></li>
                    <li><a href='#campus' >Campus</a></li>
                    <li><a href='#testimonials' >Testimonials</a></li>
                    <li><a href='#contact' className="btn">Contact</a></li>
                </ul>
                <img src={menuIcon} alt="" className="menu-icon" onClick={toggleMenu} />
            </nav>
        </>
    )
};

export default NavBar