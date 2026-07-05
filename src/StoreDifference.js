import React, { useRef, useState, useEffect } from "react";
import "./App.css";

import card1 from "./assets/difference/card1.png";
import card2 from "./assets/difference/card2.png";
import card3 from "./assets/difference/card3.png";
import card4 from "./assets/difference/card4.png";
import card5 from "./assets/difference/card5.png";
import card6 from "./assets/difference/card6.png";
import left_arrow from "./assets/left-arrow.png";
import right_arrow from "./assets/right-arrow.png";

function StoreDifference() {

    const offers = [
        {
            image: card1,
            text: (
                <>
                    No Cost EMI.<sup>◊</sup> Plus Instant Cashback.<sup>Δ</sup>
                </>
            )
        },
        {
            image: card2,
            text: (
                <>
                    <span className="blue">Exchange your smartphone,</span> get <br></br> ₹2500–₹57000<br></br> in credit towards a new<br></br> one.
                </>
            )
        },
        {
            image: card3,
            text: (
                <>
                    <span className="rainbow-text">Customise your Mac</span>
                </>
            )
        },
        {
            image: card4,
            text: (
                <>
                   <span className="black">Make them yours.</span> <br></br><span className="purple">Engrave a mix of emoji,<br></br>names and numbers for free.</span>
                </>
            )
        },
        {
            image: card5,
            text: (
                <>
                    <span className="green">Enjoy free delivery,or<br></br>easy pickup</span> from an<br></br>Apple Store
                </>
            )
        },
         {
            image: card6,
            text: (
                <>
                    <span className="blue">Trade in your eligible<br></br>MAc,Apple Watch or<br></br>iPad for instant credit.<br></br></span>In-store only.
                </>
            )
        }
    ];

    const sliderRef = useRef(null);

    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(true);

    const checkScroll = () => {

        const slider = sliderRef.current;

        if (!slider) return;

        setShowLeft(slider.scrollLeft > 10);

        setShowRight(
            slider.scrollLeft <
            slider.scrollWidth - slider.clientWidth - 10
        );

    };

    useEffect(() => {
        checkScroll();
    }, []);

    const scrollLeft = () => {

        sliderRef.current.scrollBy({
            left: -400,
            behavior: "smooth"
        });

        setTimeout(checkScroll, 300);

    };

    const scrollRight = () => {

        sliderRef.current.scrollBy({
            left: 400,
            behavior: "smooth"
        });

        setTimeout(checkScroll, 300);

    };

    return (

        <section className="store-difference">

            <h2>
                The Store Difference.
                <span> Even more reasons to shop with us.</span>
            </h2>

            <div className="difference-wrapper">

                {showLeft && (
                    <button
                        className="difference-arrow left"
                        onClick={scrollLeft}
                    >
                        <img src={left_arrow} alt="left" />
                    </button>
                )}

                <div
                    className="difference-cards"
                    ref={sliderRef}
                    onScroll={checkScroll}
                >

                    {offers.map((item, index) => (

                        <div className="difference-card" key={index}>

                            <img
                                src={item.image}
                                alt=""
                                className="difference-icon"
                            />

                            <h3>{item.text}</h3>

                        </div>

                    ))}

                </div>

                {showRight && (
                    <button
                        className="difference-arrow right"
                        onClick={scrollRight}
                    >
                        <img src={right_arrow} alt="right" />
                    </button>
                )}

            </div>

        </section>

    );
}

export default StoreDifference;