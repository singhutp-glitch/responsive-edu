import React from "react";
import './Campus.css'
import gallery1 from '../../assets/gallery-1.avif'
import gallery2 from '../../assets/gallery-2.avif'
import gallery3 from '../../assets/gallery-3.avif'
import gallery4 from '../../assets/gallery-4.avif'
import whiteArrow from '../../assets/white-arrow.png'
const Campus=()=>{

    return (
        <div className="campus" id="campus">
            <div className="gallery">
                <img src={gallery1} alt="" />
                <img src={gallery2} alt="" />
                <img src={gallery3} alt="" />
                <img src={gallery4} alt="" />
            </div>
            <button className="btn dark-btn">see more here<img src={whiteArrow} alt="" /></button>
        </div>
    )
};

export default Campus