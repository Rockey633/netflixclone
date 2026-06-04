import React from "react";
import Card from "./Card";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import './Section3.css'

function HomeMangement() {



    const cards = [
        {
            video: "https://www.youtube.com/embed/vvLQAWx3jLU?si=GQ6Y2eI8Hsa4tB_d",
            title: "YouTube Video 1",
            description: "Bhakti Vedio 1 ",
        },
        {
            video: "https://www.youtube.com/embed/30YNd5fEGMo?si=brxRH7qz0wAy8v3y",
            title: "YouTube Video 2",
            description: "Bhakti Vedio 2 ",
        },
        {
            video: "https://www.youtube.com/embed/1qmPNot9NJs?si=PjqMTMcTHtVQb5lN",
            title: "YouTube Video 3",
            description: "Bhakti Vedio 3 ",
        },
        {
            video: "https://www.youtube.com/embed/vBJ5HSs-N9o?si=YfUzSDOvEf6gih9Q",
            title: "YouTube Video 4",
            description: "Bhakti Vedio 4 ",
        },
        {
            video: "https://www.youtube.com/embed/miJXSrm3gz4?si=PQMpmDIRdpor2MUr",
            title: "YouTube Video 5",
            description: "Bhakti Vedio 5 ",
        },
        // {
        //     video: "https://www.youtube.com/embed/uSb0M_UQE1o?si=QEeTVuzkruDHMcwm",
        //     title: "YouTube Video 1",
        //     description: "Moring Vibs vedio 1",
        // },
        // {
        //     video: "https://www.youtube.com/embed/_pWYaGi_FiM?si=EwmPpAhZj1HGIJrb",
        //     title: "YouTube Video 2",
        //     description: "Moring Vibs vedio 2",
        // },
        // {
        //     video: "https://www.youtube.com/embed/fCdS-UShx4c?si=_5IMZau_PVB1snvq",
        //     title: "YouTube Video 3",
        //     description: "Moring Vibs vedio 3",
        // },
        // {
        //     video: "https://www.youtube.com/embed/id5_3dKvEBg?si=GDICY0tO15SgomAu",
        //     title: "YouTube Video 4",
        //     description: "Moring Vibs vedio 4",
        // },
        // {
        //     video: "https://www.youtube.com/embed/uJtoY919sjU?si=vnxfZuTcuD4QfdP7",
        //     title: "YouTube Video 5",
        //     description: "Moring Vibs vedio 5",
        // },
    ];

    return (
        <>
            <p className="hedaer">Because you watched 13 Hours: The Secret Soldiers of Benghazi</p>
            <div className="card-container">

                {cards.map((card, index) => (
                    <Card
                        key={index}
                        video={card.video}
                        title={card.title}
                        description={card.description}
                    />
                ))}
            </div>
        </>
    );

}

export default HomeMangement;
