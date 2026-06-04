import React from 'react'

import './HomeContent.css';
import 'remixicon/fonts/remixicon.css';
import HomeContentCard from './PageSubset/HomeContentCard';
import Footer from '../../src/Components/Footer.js';

const HomeContent = () => {
    return (
        <>
            <div className="hero">
                <div className="image1"></div>

                <div className="overlay"></div>

                <div className="centerText">
                    <h2 className="brand">NETFLIX</h2>

                    <h1 className="title1">DEEDPOOL VS WOLBORIN</h1>

                    <h5 className="release">Coming on Saturday</h5>

                    <p className="desc1">
                        The cabbie grabs Deadpool's hand and pulls him through to the
                        front. Deadpool's head rests upside down on the bench seat
                        as he maneuvers his legs through. The cabbie turns the
                        helping hand into a HANDSHAKE, then turns down the Juice.
                    </p>

                    <div className="hero-buttons">
                        <button className="btn-remind">
                            <i className="ri-notification-3-fill"></i>
                            Remind Me
                        </button>

                        <button className="btn-info">
                            <i className="ri-information-fill"></i>
                            More Info
                        </button>
                    </div>
                </div>
            </div>
            <HomeContentCard />
            <Footer />

        </>

    );
};
export default HomeContent;