import React from "react";
import "./MyListContentFooter.css";
import "remixicon/fonts/remixicon.css";

const MyListContentFooter = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Brand */}
                <div className="footer-brand">
                    <h2>NETFLIX</h2>
                    <p>Watch unlimited movies and TV shows.</p>
                </div>

                {/* Links */}
                <div className="footer-links">
                    <div>
                        <h4>Company</h4>
                        <ul>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Press</li>
                        </ul>
                    </div>

                    <div>
                        <h4>Help</h4>
                        <ul>
                            <li>FAQ</li>
                            <li>Support</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>

                    <div>
                        <h4>Legal</h4>
                        <ul>
                            <li>Privacy Policy</li>
                            <li>Terms of Use</li>
                            <li>Cookies</li>
                        </ul>
                    </div>
                </div>

                {/* Social */}
                <div className="footer-social">
                    <h4>Follow Us</h4>
                    <div className="social-icons">
                        <i className="ri-facebook-fill"></i>
                        <i className="ri-instagram-line"></i>
                        <i className="ri-twitter-x-line"></i>
                        <i className="ri-youtube-fill"></i>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                <p>© 2025 Netflix Clone | Designed by You</p>
            </div>
        </footer>
    );
};




export default MyListContentFooter