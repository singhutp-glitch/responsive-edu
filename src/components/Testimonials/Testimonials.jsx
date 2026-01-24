import React, { useEffect, useRef } from "react";
import './Testimonials.css'
import nextIcon from '../../assets/next-icon.png'
import backIcon from '../../assets/back-icon.png'
import user1 from '../../assets/user-1.png'
import user2 from '../../assets/user-2.png'
import user3 from '../../assets/user-3.png'
import user4 from '../../assets/user-4.png'
const Testimonials=()=>{
    const slider = useRef();
    let transformX=0;
    let isMobile = window.matchMedia("(max-width: 600px)").matches;
    let maxTx= isMobile? -75:-50;

    useEffect(()=>{
        const media = window.matchMedia("(max-width: 600px)");
        const onMediaChange=()=>{
            isMobile = media.matches;
            maxTx= isMobile? -75:-50;
            if(transformX<maxTx)
            {
                transformX=maxTx;
                slider.current.style.transform=`translateX(${transformX}%)`
            }
        };
        media.addEventListener('change',onMediaChange)

        return ()=>{media.removeEventListener('change',onMediaChange);
        };
    },[]);


    const slideForward=()=>{
        if(transformX>maxTx)
        {
            transformX-=25;
        }
        slider.current.style.transform=`translateX(${transformX}%)`;
    };
    const slideBackward=()=>{
     if(transformX<0)
        {
            transformX+=25;
        }
        slider.current.style.transform=`translateX(${transformX}%)`;
   
    };
    

    return (
        <div className="testimonials" id='testimonials'>
            <img src={nextIcon} alt="" className="next-arrow" onClick={slideForward} />
            <img src={backIcon} alt="" className="back-arrow" onClick={slideBackward}/>
        
        <div className="slider">
            <ul ref={slider}>
                <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user1} alt="" />
                                <div>
                                    <h3>Willian speaker</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, quis dolores nesciunt minus tempora sequi doloremque eaque quae similique mollitia.</p>
                        </div>
                </li>
                <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user2} alt="" />
                                <div>
                                    <h3>Willian speaker</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, quis dolores nesciunt minus tempora sequi doloremque eaque quae similique mollitia.</p>
                        </div>
                </li>
                <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user3} alt="" />
                                <div>
                                    <h3>Willian speaker</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, quis dolores nesciunt minus tempora sequi doloremque eaque quae similique mollitia.</p>
                        </div>
                </li>
                <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user4} alt="" />
                                <div>
                                    <h3>Willian speaker</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, quis dolores nesciunt minus tempora sequi doloremque eaque quae similique mollitia.</p>
                        </div>
                </li>
            </ul>
        </div>
        </div>
    )
};

export default Testimonials