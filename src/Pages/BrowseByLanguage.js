import React, { useRef, useState } from "react";
import "./BrowseByLanguage.css";
import BrowseByLanguageFooter from "./PageSubset/BrowseByLanguageFooter.js"
import "remixicon/fonts/remixicon.css";



const movies = [
    {
        id: 1,
        title: "Deadpool vs Wolverine",
        language: "English",
        category: "Hollywood",
        release: "Saturday",
        imageClass: "image5",
    },
    {
        id: 2,
        title: "Leo",
        language: "Tamil",
        category: "South Indian",
        release: "Friday",
        imageClass: "image6",
    },
    {
        id: 3,
        title: "Salaar",
        language: "Telugu",
        category: "South Indian",
        release: "Next Week",
        imageClass: "image7",
    },
    {
        id: 4,
        title: "Pushpa 2",
        language: "Telugu",
        category: "South Indian",
        release: "Soon",
        imageClass: "image7",
    },
    {
        id: 5,
        title: "Jawan",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
    {
        id: 6,
        title: "Deadpool vs Wolverine",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
    {
        id: 7,
        title: "Pushpa 2",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
    {
        id: 8,
        title: "Salaar",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
    {
        id: 9,
        title: "Leo",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
    {
        id: 10,
        title: "Deadpool vs Wolverine",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
    {
        id: 11,
        title: "Salaar",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
    {
        id: 12,
        title: "Jawan",
        language: "Hindi",
        category: "Bollywood",
        release: "Now Streaming",
        imageClass: "image7",
    },
];

const languages = ["All", "Hindi", "English", "Tamil", "Telugu", "Korean"];

const BrowseByLanguage = () => {
    const sliderRef = useRef(null);
    const [activeLang, setActiveLang] = useState("All");

    const filteredMovies =
        activeLang === "All"
            ? movies
            : movies.filter((m) => m.language === activeLang);

    const slideLeft = () => {
        sliderRef.current.scrollLeft -= 300;
    };

    const slideRight = () => {
        sliderRef.current.scrollLeft += 300;
    };

    return (
        <>
            <div className="browse-container">
                {/* Language Row */}
                <h2 className="section-title"> Browse by Languages</h2>

                <div className="language-row">
                    {languages.map((lang) => (
                        <button
                            key={lang}
                            className={`language-btn ${activeLang === lang ? "active" : ""
                                }`}
                            onClick={() => setActiveLang(lang)}
                        >
                            {lang}
                        </button>
                    ))}
                </div>

                {/* Movie Carousel */}
                <div className="carousel-wrapper">
                    <button className="nav-btn left" onClick={slideLeft}>
                        <i className="ri-arrow-left-s-line"></i>
                    </button>

                    <div className="movie-row" ref={sliderRef}>
                        {filteredMovies.map((movie) => (
                            <div className="movie-card" key={movie.id}>
                                <div className={`movie-image ${movie.imageClass}`}>
                                    <div className="movie-overlay">
                                        <h3>{movie.title}</h3>
                                        <p className="movie-category">
                                            {movie.language} • {movie.category}
                                        </p>
                                        <p className="release">Coming on {movie.release}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="nav-btn right" onClick={slideRight}>
                        <i className="ri-arrow-right-s-line"></i>
                    </button>
                </div>
            </div>

            <BrowseByLanguageFooter />

        </>
    );
};

export default BrowseByLanguage