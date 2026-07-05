import React from "react";
import { useRef, useState, useEffect } from "react";
import './App.css';

import ch1 from './assets/choice/ch1.jpg';
import ch2 from './assets/choice/ch2.jpg';
import ch3 from './assets/choice/ch3.jpg';
import ch4 from './assets/choice/ch4.jpg';
import ch5 from './assets/choice/ch5.jpg';
import ch6 from './assets/choice/ch6.jpg';
import ch7 from './assets/choice/ch7.jpg';
import ch8 from './assets/choice/ch8.jpg';
import ch9 from './assets/choice/ch9.jpg';

import left_arrow from './assets/left-arrow.png';
import right_arrow from './assets/right-arrow.png';

function AudioSection(){
    const types = [
        {
        tag: "",
        title:"Get 3 months of Apple Music free.",  
        desc:"Included with the purchase of selected Apple devices.",
        name:"",
        price:"",
        image:ch1,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"AirPods Max 2 - Midnight",
        price:"MRP ₹67900.00 (Incl. of all taxes)",
        image:ch2,
        text: "dark"
        },
        {
        tag: "Free Engraving",
        title:"",
        desc:"",
        name:"AirPods Pro 3",
        price:"MRP ₹25900.00  (Incl. of all taxes)",
        image:ch3,
        text: "dark"
        },
        {
        tag: "Free Engraving",
        title:"",
        desc:"",
        name:"AirPods 4 with Active Noise Cancellation",
        price:"MRP ₹17900.00  (Incl. of all taxes)",
        image:ch4,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"Powerbeats Pro 2 – High-Performance Earbuds – Electric Orange",
        price:"MRP ₹29900.00  (Incl. of all taxes)",
        image:ch5,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"HomePod - Midnight",
        price:"MRP ₹44900.00  (Incl. of all taxes)",
        image:ch6,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"HomePod mini - Orange",
        price:"MRP ₹15900.00  (Incl. of all taxes)",
        image:ch7,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"Beats Solo 4 – On-Ear Wireless Headphones – Cloud Pink",
        price:"RP ₹11900.00 (Incl. of all taxes)",
        image:ch8,
        text: "dark"
        },
        {
        tag: "",
        title:"",
        desc:"",
        name:"Beats Pill – Wireless Bluetooth® Speaker – Statement Red",
        price:"MRP ₹4500.00 (Incl. of all taxes)",
        image:ch9,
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
            <h2>Loud and clear. <span>Unparalleled choices for rich, high-quality sound.</span></h2>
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
                                className={`card ${item.text} ${index === 0 ? 'intro-card' : 'item-card'}`} 
                                style={{ backgroundImage: `url(${item.image})` }}
                            >
                                <div className="card-info">
                                    {index === 0 ? (
                                        <div className="intro-text">
                                            <h3>{item.title}</h3>
                                            <p className="subtitle">{item.desc}</p>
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

export default AudioSection;