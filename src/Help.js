import React from "react";
import { useRef, useState } from "react";
import './App.css';

import card1 from './assets/help/card1.jpeg';
import card2 from './assets/help/card2.jpeg';
import card3 from './assets/help/card3.jpeg';
import card4 from './assets/help/card4.jpeg';
import card5 from './assets/help/card5.jpeg';
import card6 from './assets/help/card6.jpeg';
import card7 from './assets/help/card7.png';
import left_arrow from './assets/left-arrow.png';
import right_arrow from './assets/right-arrow.png';

function Help(){

    const products = [
        {
            tag : "",
            title: "Shop with a special over video",
            subtitle: "chose your next device in a guided,one-way video session.",
            image: card1,
            text: "dark"
        },
        {
            tag : "APPLE SPECIALIST",
            title: "Shop one on one with a Specialist",
            title1:"online.",
            subtitle:"",
            image: card2,
            text: "dark"
        },
         {
            tag : "Today at Apple",
            title: "Explore Apple Intelligence",
            subtitle: "come and try it for yourself in free session at the Apple store.",
            image: card3,
            text: "dark"
        },

           {
            tag : "Today at Apple",
            title: "Join free sessions at your Apple Store.",
            subtitle:"Learn about the latest features and how to go further with your Apple devices.",
            image: card4,
            text: "dark"
        },
          {
            tag : "SMALL BUSINESS",
            title: "From enterprises to small",
            subtitle:"business,we'll work with you.",
            image: card5,
            text: "white"
        },
        {
            tag : "PERSONAL SETUP",
            title: "Set up your new device with help from a Specialist.",
            subtitle:"let us guide you through data transfer,the latest features and more,in an online,one-to-one session",
            image: card6,
            text: "dark"
        },
          {
            tag : "Watch AND LEARN",
            title: "Need support?our teams are here for you.",
            subtitle:" ",
            image: card7,
            text: "dark"
        },
    ]

    const sliderRef = useRef(null);
    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(false);
    
    const checkScroll = () => {
        const slider = sliderRef.current;
        setShowLeft(slider.scrollLeft > 10);
        setShowRight(slider.scrollLeft < slider.scrollWidth - slider.clientWidth - 10)
    }
    
    const scrollLeft = () => {
        sliderRef.current.scrollBy({
            left: -200,
            behavior : "smooth"
        });
        setTimeout(checkScroll, 300);
    }
    
    const scrollRight = () => {
        sliderRef.current.scrollBy({
            left: 200,
            behavior : "smooth"
        })
    }

    return(
        <section className="latest">
            <h2>Help is here <span>Whenever and however you need it.</span></h2>
            <div className="slider-wrapper">
                {
                    showLeft && 
                        <button className="arrow left" onClick={scrollLeft}>
                            <img src={left_arrow} alt="left arrow"/>
                        </button>
                }
                <div className="cards" ref={sliderRef} onScroll={checkScroll}>
                    {
                        products.map((item, index) => (
                            <div className={ `card ${item.text}`} style={{ backgroundImage: `url(${item.image})` }}>
                                <div className="overlay">
                                    {
                                        item.tag && (
                                            <p className="tag">{item.tag}</p>
                                        )
                                    }
                                    {
                                        !item.tag && (
                                            <div className="space"/>
                                        )
                                    }
                                    <h3>{item.title}</h3>
                                    <p>{item.subtitle}</p>
                                    <p>{item.subtitle2}</p>
                                    <span>{item.price}</span>
                                </div>
                            </div>
                        ))
                    }
                </div>
                {
                    showRight && 
                        <button className="arrow right" onClick={scrollRight}>
                            <img src={right_arrow} alt="left arrow"/>
                        </button>
                }
            </div>
        </section>
    )
}

export default Help;
