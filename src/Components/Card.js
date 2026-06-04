import React from 'react';
import './Card.css';

function Card({ title, video, description }) {
    return (
        <>
            <div className="card">

                <iframe
                    width="300"
                    height="180"
                    src={video}
                    title={title}
                    allowFullScreen

                />


                <h3>{title}</h3>
                <p>{description}</p>



            </div>
        </>
    );
}

export default Card;

