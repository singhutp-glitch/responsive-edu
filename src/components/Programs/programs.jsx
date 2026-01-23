import React from "react";
import './programs.css'
import program1 from '../../assets/program-1.avif';
import program2 from '../../assets/program-2.avif'
import program3 from '../../assets/program-3.avif'
import programIcon1 from '../../assets/program-icon-1.png'
import programIcon2 from '../../assets/program-icon-2.png'
import programIcon3 from '../../assets/program-icon-3.png'

const Programs=()=>{

    return (
        <div className="programs" id='programs'>
            <div className="program">
                <img src={program1} alt="" />
                <div className="caption">
                    <img src={programIcon1} alt="" />
                    <p>Graduation Degree</p>
                </div>
            </div>
            <div className="program">
                <img src={program2} alt="" />
                <div className="caption">
                    <img src={programIcon2} alt="" />
                    <p>Masters Degree</p>
                </div>
            </div>
            <div className="program">
                <img src={program3} alt="" />
                <div className="caption">
                    <img src={programIcon3} alt="" />
                    <p>PHD Degree</p>
                </div>
            </div>
        </div>
    )
};

export default Programs