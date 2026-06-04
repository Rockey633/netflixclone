import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'remixicon/fonts/remixicon.css';

import './Footer.css';

const Footer = () => {
    return (
        <>
            <div className="icon1">
                <i class="ri-facebook-fill"></i>
                <i class="ri-instagram-line"></i>
                <i class="ri-twitter-line"></i>
                <i class="ri-youtube-line"></i>
            </div>

            <div className="footer-section">


                <div className="content1">
                    <a href="#">
                        <p>Audio Description</p>
                        <p>Investor Rsitations</p>
                        <p>Legal Notices</p>
                    </a>


                </div>
                <div className="content2">
                    <a href="#">
                        <p>Help Centre</p>
                        <p>Jobs</p>
                        <p>Cookie Preferences</p>
                    </a>

                </div>
                <div className="content3">
                    <a href="#">
                        <p>Gift Carda</p>
                        <p>Terms of Use</p>
                        <p>Corporate information</p>
                    </a>

                </div>
                <div className="content4">
                    <a href="#">
                        <p>Modu Cantre</p>
                        <p>Privacy</p>
                        <p>Contact Us</p>
                    </a>

                </div>


            </div>
            <p className="last-footer">1987-2025 Netflix ,Inc</p>

        </>
    )
}

export default Footer;