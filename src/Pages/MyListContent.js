import React, { useRef } from "react";
import "./MyListContent.css";
import "remixicon/fonts/remixicon.css";
import MyListContentFooter from "./PageSubset/MyListContentFooter";

const movieList = [
    { id: 1, title: "Deadpool vs Wolverine", category: "Hollywood", release: "Saturday", description: "Action packed multiverse movie.", imageClass: "image5" },
    { id: 2, title: "Leo", category: "South Indian", release: "Friday", description: "Thalapathy Vijay action thriller.", imageClass: "image6" },
    { id: 3, title: "Salaar", category: "South Indian", release: "Next Week", description: "Prabhas powerful action drama.", imageClass: "image7" },
    { id: 4, title: "Salaar 2", category: "South Indian", release: "Next Month", description: "Sequel with more action.", imageClass: "image5" },
    { id: 5, title: "KGF 3", category: "South Indian", release: "Coming Soon", description: "Rocky returns.", imageClass: "image6" },
    { id: 6, title: "Pushpa 2", category: "South Indian", release: "Soon", description: "Rule continues.", imageClass: "image7" },
];

const MyListContent = () => {
    const sliderRef = useRef(null);

    const slideLeft = () => {
        sliderRef.current.scrollLeft -= 300;
    };

    const slideRight = () => {
        sliderRef.current.scrollLeft += 300;
    };

    return (
        <>
            <div className="mylist-container">
                <h2 className="section-title"> Coming Soon</h2>

                <div className="carousel-wrapper">
                    {/* Left Arrow */}
                    <button className="nav-btn left" onClick={slideLeft}>
                        <i className="ri-arrow-left-s-line"></i>
                    </button>

                    {/* Slider */}
                    <div className="movie-row" ref={sliderRef}>
                        {movieList.map((movie) => (
                            <div className="movie-card" key={movie.id}>
                                <div className={`movie-image ${movie.imageClass}`}>
                                    <div className="movie-overlay">
                                        <h3>{movie.title}</h3>
                                        <p className="movie-category">{movie.category}</p>
                                        <p className="movie-desc">{movie.description}</p>

                                        <div className="movie-actions">
                                            <button><i className="ri-notification-3-fill"></i></button>
                                            <button><i className="ri-information-fill"></i></button>
                                        </div>
                                    </div>
                                </div>

                                <div className="movie-info">
                                    <p>Coming on {movie.release}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Arrow */}
                    <button className="nav-btn right" onClick={slideRight}>
                        <i className="ri-arrow-right-s-line"></i>
                    </button>
                </div>
            </div>
            <MyListContentFooter />
        </>
    );
};

export default MyListContent;
