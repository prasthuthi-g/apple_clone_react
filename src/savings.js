import React from "react";
import { useRef, useState, useEffect } from "react";
import './App.css';

import pic from './assets/savings/pict1.jpg';

function Savings(){
    const save = [
        {
        tag: "EDUCATION",
        title:"Save on a new Mac, iPad and Apple Watch with education pricing. Footnote ±",
        desc:"",
        image:pic,
        text: "dark"
        }
    ]

    return(
        <section className="shop-section">
            <h2>Savings and offers. <span>Exclusive deals, special stores and more.</span></h2>
            <div className="slider-container">
                
                <div className="slider" >    
                    {
                        save.map((item, index) => (
                            <div key={index} className={ `card ${item.text}`} style={{ backgroundImage: `url(${item.image})` }}>
                                <div className="card-info">
                                    {
                                        item.tag ? (
                                            <p className="badge">{item.tag}</p>
                                        ) : (
                                            <div className="spacer"/>
                                        )
                                    }
                                    <h3>{item.title}</h3>
                                    <p className="subtitle">{item.desc}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
                
            </div>
        </section>
    )
}

export default Savings;