import React from "react";
import './Contact.css'
import msgIcon from '../../assets/msg-icon.png';
import mailIcon from '../../assets/mail-icon.png'
import phoneIcon from '../../assets/phone-icon.png'
import locationIcon from '../../assets/location-icon.png'
import whiteArrow from '../../assets/white-arrow.png'
const Contact=()=>{

    return (<div className="contact" id='contact'>
        <div className="contact-col">
            <h3>Send us message <img src={msgIcon} alt="" /></h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt qui dicta aperiam ut neque minima vel voluptatem tempore maxime. Exercitationem temporibus fugit quam eum omnis hic laudantium. Fugiat blanditiis quam corporis numquam at aut.</p>
            <ul>
                <li><img src={mailIcon} alt="" />gratestack@email.com</li>
                <li><img src={phoneIcon} alt="" />987654321</li>
                <li><img src={locationIcon} alt="" />Lorem ipsum dolor sit amet, USA</li>
            </ul>
        </div>
        <div className="contact-col">
            <form action="#">
                <label>Name:</label>
                <input type="text" name='name' placeholder="enter your name" required/>
                <label>Phone number</label>
                <input type="tel" name='phone' placeholder="enter your phone numenr" required/>
                <label>write your message</label>
                <textarea name="message" rows='6' placeholder="enter your message" required></textarea>
                <button type='submit' className="btn dark-btn">Submit now
                    <img src={whiteArrow} alt="" />
                </button>
                </form>
        </div>
    </div>
 )
};

export default Contact