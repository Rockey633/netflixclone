import React from 'react';
import './ImageSection.css';
import 'remixicon/fonts/remixicon.css';

const ImageSection = () => {
    return (
        <div className="hero">
            <div className="image"></div>

            <div className="overlay"></div>

            <div className="centerText">
                <h2 className="brand">NETFLIX</h2>

                <h1 className="title">JACK VS JOSHUA</h1>

                <h5 className="release">Coming on Saturday</h5>

                <p className="desc">
                    Boxing disruptor Jake Paul challenges heavyweight powerhouse
                    Anthony Joshua live in a career-defining super fight from
                    Most Valuable Promotions.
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
    );
};

export default ImageSection;
