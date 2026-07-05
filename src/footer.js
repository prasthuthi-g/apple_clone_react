import React from "react";
import { useRef, useState, useEffect } from "react";
import './App.css';

function Footer() {
    return (
        <div className="site-footer">
            <footer className="footer-content">
                
                <div className="footer-crumbs">
                    <span className="apple-logo"></span>
                    <span className="separator">&gt;</span>
                    <span className="current-page">Apple Store Online</span>
                </div>

                <div className="footer-grid">
                    <div className="footer-col">
                        <h3>Shop and Learn</h3>
                        <p>Store</p>
                        <p>Mac</p>
                        <p>iPad</p>
                        <p>iPhone</p>
                        <p>Watch</p>
                        <p>AirPods</p>
                        <p>TV & Home</p>
                        <p>AirTag</p>
                        <p>Accessories</p>
                        <p>Gift Cards</p>
                        <div className="footer-subcol">
                            <h3>Apple Wallet</h3>
                            <p>Wallet</p>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h3>Account</h3>
                        <p>Manage Your Apple Account</p>
                        <p>Apple Store Account</p>
                        <p>iCloud.com</p>
                        <div className="footer-subcol">
                            <h3>Entertainment</h3>
                            <p>Apple One</p>
                            <p>Apple TV+</p>
                            <p>Apple Music</p>
                            <p>Apple Arcade</p>
                            <p>Apple Podcasts</p>
                            <p>Apple Books</p>
                            <p>App Store</p>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h3>Apple Store</h3>
                        <p>Find a Store</p>
                        <p>Genius Bar</p>
                        <p>Today at Apple</p>
                        <p>Apple Summer Camp</p>
                        <p>Ways to Buy</p>
                        <p>Apple Trade In</p>
                        <p>Recycling Programme</p>
                        <p>Order Status</p>
                        <p>Shopping Help</p>
                    </div>

                    <div className="footer-col">
                        <h3>For Business</h3>
                        <p>Apple and Business</p>
                        <div className="footer-subcol">
                            <h3>For Education</h3>
                            <p>Apple and Education</p>
                            <p>Shop for Education</p>
                            <p>Shop for College</p>
                        </div>
                        <div className="footer-subcol">
                            <h3>For Healthcare</h3>
                            <p>Apple in Healthcare</p>
                            <p>Health on Apple Watch</p>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h3>Apple Values</h3>
                        <p>Accessibility</p>
                        <p>Environment</p>
                        <p>Privacy</p>
                        <p>Supply Chain</p>
                        <div className="footer-subcol">
                            <h3>About Apple</h3>
                            <p>Newsroom</p>
                            <p>Apple Leadership</p>
                            <p>Career Opportunities</p>
                            <p>Investors</p>
                            <p>Ethics & Compliance</p>
                            <p>Events</p>
                            <p>Contact Apple</p>
                        </div>
                    </div>
                </div>

                <div className="footer-retail">
                    More ways to shop: <a href="#store">Find an Apple Store</a> or <a href="#retailer">other retailer</a> near you. Or call 000800 040 1966.
                </div>

                <div className="footer-bottom">
                    <div className="copyright">
                        Copyright © 2026 Apple Inc. All rights reserved.
                    </div>
                    <div className="footer-legal-links">
                        <a href="#privacy">Privacy Policy</a>
                        <a href="#terms">Terms of Use</a>
                        <a href="#sales">Sales Policy</a>
                        <a href="#legal">Legal</a>
                        <a href="#site">Site Map</a>
                    </div>
                    <div className="location">
                        India
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Footer;