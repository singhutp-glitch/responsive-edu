import React, { useEffect, useState } from "react";
import './NavBar.css';
import logo from '../../assets/logo.png';
import { Link } from "react-scroll";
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
                    <li><Link to='hero' smooth={false} offset={0} duration={500}>Home</Link></li>
                    <li><Link to='program' smooth={false} offset={-260} duration={500}>Program</Link></li>
                    <li><Link to='about' smooth={false} offset={-120} duration={500}>About</Link></li>
                    <li><Link to='campus' smooth={false} offset={-260} duration={500}>Campus</Link></li>
                    <li><Link to='testimonials' smooth={false} offset={-260} duration={500}>Testimonials</Link></li>
                    <li><Link to='contact' smooth={false} offset={0} duration={500} className="btn">Contact</Link></li>
                </ul>
                <img src={menuIcon} alt="" className="menu-icon" onClick={toggleMenu} />
            </nav>
        </>
    )
};

export default NavBar