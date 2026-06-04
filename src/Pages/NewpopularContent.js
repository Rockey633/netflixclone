import React from 'react'

import './NewpopularContent.css';
import 'remixicon/fonts/remixicon.css';
import NewpopularSubContent from './PageSubset/NewpopularSubContent';

import Footer from '../../src/Components/Footer.js';


const NewpopularContent = () => {
    return (
        <>
            <div className="hero">
                <div className="image4"></div>

                <div className="overlay"></div>

                <div className="centerText">
                    <h2 className="brand">NETFLIX</h2>

                    <h1 className="title1">NEWPOPULAR VS POPULAR </h1>

                    <h5 className="release">Coming on Sunday</h5>

                    <p className="desc1">
                        Depending on your goal, "Netflix screen script" can refer to reading official screenplays, submitting your own work, or using technical tools to enhance your viewing experience.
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
            <NewpopularSubContent />
            <Footer />
        </>

    );
};



export default NewpopularContent;