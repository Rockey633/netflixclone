import React, { useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./HomeMangement.css";

const HomeMangement = () => {
    const sliderRef = useRef(null);

    const cards = [
        { id: 1, title: "Stranger Things", video: "https://www.youtube.com/embed/b9EkMc79ZSU" },
        { id: 2, title: "Kapil Show", video: "https://www.youtube.com/embed/TcMBFSGVi1c" },
        { id: 3, title: "Raat Akeli Hai", video: "https://www.youtube.com/embed/EXeTwQWrcwY" },
        { id: 4, title: "Movie 4", video: "https://www.youtube.com/embed/EXeTwQWrcwY" },
        { id: 5, title: "Movie 5", video: "https://www.youtube.com/embed/EXeTwQWrcwY" },
        { id: 6, title: "Movie 6", video: "https://www.youtube.com/embed/EXeTwQWrcwY" }
    ];

    const scrollLeft = () => {
        sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
    };

    const scrollRight = () => {
        sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
    };

    return (
        <div className="trending">
            <h2>Trending Now</h2>

            <button className="nav-btn left" onClick={scrollLeft}>❮</button>
            <button className="nav-btn right" onClick={scrollRight}>❯</button>

            <div className="trending-row" ref={sliderRef}>
                {cards.map((item) => (
                    <div className="trending-card" key={item.id}>
                        <span className="rank">{item.id}</span>

                        <iframe
                            src={item.video}
                            title={item.title}
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                        ></iframe>

                        <p>{item.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeMangement;
