import React from "react";
import { useRef, useState } from "react";
import './App.css';

import card1 from './assets/latest/card1.jpeg';
import card2 from './assets/latest/card2.jpeg';
import card3 from './assets/latest/card3.jpeg';
import card4 from './assets/latest/card4.jpeg';
import card5 from './assets/latest/card5.jpeg';
import card6 from './assets/latest/card6.jpeg';
import card7 from './assets/latest/card7.jpeg';
import card8 from './assets/latest/card8.jpeg';
import card9 from './assets/latest/card9.jpeg';
import card10 from './assets/latest/card10.jpeg';
import card11 from './assets/latest/card11.jpeg';
import card12 from './assets/latest/card12.jpeg';
import card13 from './assets/latest/card13.jpeg';

import left_arrow from './assets/left-arrow.png';
import right_arrow from './assets/right-arrow.png';

function Latest(){

    const products = [
        {
            tag : "",
            title: "iPhone 17 Pro",
            subtitle: "All Out Pro",
            price: "From ₹134900.00 Footnote †",
            image: card1,
            text: "white"
        },
        {
            tag : "NEW",
            title: "MacBook Neo",
            subtitle: "The magic of Mac at a suprising price.",
            price: "From ₹79990.00 Footnote †",
            image: card2,
            text: "dark"
        },
        {
            tag : "",
            title: "iPhone 17e",
            subtitle: "Feature stacked.Value packed",
            price: "From ₹79990.00 Footnote †",
            image: card3,
            text: "dark"
        },
        {
            tag : "",
            title: "AirPods Max 2",
            subtitle: "new intelligent features",
            subtitle2:"More immersive Lisening",
            price: "From ₹79990.00 Footnote †",
            image: card4,
            text: "dark"
        },
        {
            tag : "",
            title: "MacBook Pro",
            subtitle: "Now with M5,M5 Pro and M5 Max.",
            price: "From ₹79990.00 Footnote †",
            image: card5,
            text: "white"
        },
           {
            tag : "",
            title: "MacBook Air",
            subtitle: "Now supercharged by M5.",
            price: "From ₹149900.00 Footnote †",
            image: card6,
            text: "dark"
        },
           {
            tag : "",
            title: "iPad Air",
            subtitle: "Now supercharged by M4.",
            price: "From ₹89900.00 Footnote †",
            image: card7,
            text: "dark"
        },
        {
            tag : "",
            title: "Apple Watch Series 11",
            subtitle: "The ultimate way to watch your health.",
            price: "From ₹46900.00 Footnote †",
            image: card8,
            text: "dark"
        },
          {
            tag : "",
            title: "iphone 17",
            subtitle: "Magichromatic.",
            price: "From ₹82900.00 Footnote †",
            image: card9,
            text: "dark"
        },
         {
            tag : "",
            title: "iphone Air",
            subtitle: "The thinnest iPhone ever.",
            price: "From ₹119900.00 Footnote †",
            image: card10,
            text: "dark"
        },
          {
            tag : "",
            title: "Studio Display",
            subtitle: "a sight to be bold.",
            price: "From ₹189900.00 Footnote †",
            image: card11,
            text: "dark"
        },
         {
            tag : "",
            title: "Studio Display XDR",
            subtitle: "Pixel sharpner.",
            price: "From ₹399900.00 Footnote †",
            image: card12,
            text: "white"
        },
        {
            tag : "",
            title: "Apple Watch Se 3",
            subtitle: "Walk it.Talk it.Track it.Love it.",
            price: "From ₹25900.00 Footnote †",
            image: card13,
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
            <h2>The latest. <span>Take a look at what’s new right now.</span></h2>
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

export default Latest;
