import React from "react";
import { useRef, useState, useEffect } from "react";
import './App.css';

import phone1 from './assets/accessories/phone1.jpg';
import phone2 from './assets/accessories/phone2.jpg';
import phone3 from './assets/accessories/phone3.jpg';
import phone4 from './assets/accessories/phone4.jpg';
import phone5 from './assets/accessories/phone5.jpg';
import phone6 from './assets/accessories/phone6.jpg';
import phone7 from './assets/accessories/phone7.jpg';
import phone8 from './assets/accessories/phone8.jpg';
import phone10 from './assets/accessories/phone10.jpg';
import phone11 from './assets/accessories/phone11.jpg';
import phone12 from './assets/accessories/phone12.jpg';

import left_arrow from './assets/left-arrow.png';
import right_arrow from './assets/right-arrow.png';

function Accessories(){
    const types = [
        {
        tag: "",
        title:"Here and wow.",
        desc:"The accessories you love. In a fresh mix of colours.",
        name:"",
        price:"",
        image:phone1,
        text: "dark"
        },
        {
        tag: "New",
        title:"",
        desc:"",
        name:"iPhone 17 Pro Silicone Case with MagSafe – Bright Guava",
        price:"MRP ₹4900.00 (Incl. of all taxes)",
        image:phone2,
        text: "dark"
        },
        {
        tag: "New",
        title:"",
        desc:"",
        name:"Crossbody Strap - Bright Guava",
        price:"MRP ₹5900.00 (Incl. of all taxes)",
        image:phone3,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"MagSafe Charger (1m)",
        price:"MRP ₹4500.00 (Incl. of all taxes)",
        image:phone4,
        text: "dark"
        },
        {
        tag: "New",
        title:"",
        desc:"",
        name:"iPhone 17e Clear Case with MagSafe",
        price:"MRP ₹4900.00 (Incl. of all taxes)",
        image:phone5,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"46mm Clementine Sport Band - M/L",
        price:"MRP ₹4500.00 (Incl. of all taxes)",
        image:phone6,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"Magic Keyboard for iPad Air 13 (M4) - US English - Black (M4) - US",
        price:"MRP ₹4500.00 (Incl. of all taxes)",
        image:phone7,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"iPhone Air MagSafe Battery",
        price:"RP ₹11900.00 (Incl. of all taxes)",
        image:phone8,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"iPhone Air Bumper - Tan",
        price:"MRP ₹4500.00 (Incl. of all taxes)",
        image:phone10,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"20W USB-C Power Adapter",
        price:"MRP ₹2190.00 (Incl. of all taxes)",
        image:phone11,
        text: "dark"
        },
        {
        tag: "",
        title:"Explore all accessories.",
        desc:"",
        name:"",
        price:"",
        image:phone12,
        text: "dark"
        },
    ]
    const sliderRef = useRef(null);
    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(false);
    
    const checkScroll = () => {
        const slider = sliderRef.current;
        if (slider) {
            setShowLeft(slider.scrollLeft > 10);
            setShowRight(slider.scrollLeft < slider.scrollWidth - slider.clientWidth - 10);
        }
    }

    useEffect(() => {
        checkScroll();
    }, []);
    
    const scrollLeft = () => {
        sliderRef.current.scrollBy({
            left: -330,
            behavior : "smooth"
        });
        setTimeout(checkScroll, 300);
    }
    
    const scrollRight = () => {
        sliderRef.current.scrollBy({
            left: 330,
            behavior : "smooth"
        });
        setTimeout(checkScroll, 300);
    }

    return(
        <section className="shop-section">
            <h2>Accessories. <span>Essentials that pair perfectly with your favourite devices.</span></h2>
            <div className="slider-container">
                {
                    showLeft && 
                        <button className="btn left-btn" onClick={scrollLeft}>
                            <img src={left_arrow} alt="left arrow"/>
                        </button>
                }
                <div className="slider" ref={sliderRef} onScroll={checkScroll}>
                    {
                        types.map((item, index) => (
                            <div 
                                key={index} 
                                className={`card ${item.text} ${item.title ? 'intro-card' : 'item-card'}`} 
                                style={{ backgroundImage: `url(${item.image})` }}
                            >
                                <div className="card-info">
                                    {item.title ? (
                                        <div className="intro-text">
                                            <h3>{item.title}</h3>
                                            {item.desc && <p className="subtitle">{item.desc}</p>}
                                        </div>
                                    ) : (
                                        <div className="item-text">
                                            {item.tag ? <p className="badge">{item.tag}</p> : <div className="spacer"/>}
                                            {item.name && <p className="title">{item.name}</p>}
                                            {item.price && <span className="price">{item.price}</span>}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    }
                </div>
                {
                    showRight && 
                        <button className="btn right-btn" onClick={scrollRight}>
                            <img src={right_arrow} alt="right arrow"/>
                        </button>
                }
            </div>
        </section>
    )
}

export default Accessories;