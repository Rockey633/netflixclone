import React from "react";
import "./BrowseByLanguageFooter.css";
import "remixicon/fonts/remixicon.css";

const BrowseByLanguageFooter = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Browse by Languages */}
                <div className="footer-section">
                    <h4 className="footer-title">
                        <i className="ri-global-line"></i> Browse by Languages
                    </h4>
                    <ul className="footer-links">
                        <li>Hindi Movies</li>
                        <li>English Movies</li>
                        <li>Tamil Movies</li>
                        <li>Telugu Movies</li>
                        <li>Kannada Movies</li>
                        <li>Malayalam Movies</li>
                        <li>Punjabi Movies</li>
                        <li>Bengali Movies</li>
                    </ul>
                </div>




                {/* Social */}
                <div className="footer-section">
                    <h4 className="footer-title">
                        <i className="ri-share-line"></i> Follow Us
                    </h4>

                </div>
                <div className="footer-social">
                    <i className="ri-facebook-fill"></i>
                    <i className="ri-instagram-line"></i>
                    <i className="ri-twitter-x-line"></i>
                    <i className="ri-youtube-fill"></i>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                <p>© 2025 MovieFlix. All Rights Reserved.</p>
            </div>


            {/* Help */}
            {/* <div className="footer-section">
                <h4 className="footer-title">
                    <i className="ri-question-line"></i> Help & Support
                </h4>
                <ul className="footer-links">
                    <li>Account</li>
                    <li>Subscription</li>
                    <li>Privacy Policy</li>
                    <li>Terms & Conditions</li>
                    <li>Contact Us</li>
                </ul>
            </div> */}


            {/* Genres */}
            {/* <div className="footer-section">
                <h4 className="footer-title">
                    <i className="ri-movie-2-line"></i> Popular Genres
                </h4>
                <ul className="footer-links">
                    <li>Action</li>
                    <li>Thriller</li>
                    <li>Comedy</li>
                    <li>Drama</li>
                    <li>Romance</li>
                    <li>Horror</li>
                    <li>Sci-Fi</li>
                    <li>Crime</li>
                </ul>
            </div> */}
        </footer>
    );
};


export default BrowseByLanguageFooter