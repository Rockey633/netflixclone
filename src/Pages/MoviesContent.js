import React, { useState } from "react";
import "./MoviesContent.css";
import "remixicon/fonts/remixicon.css";


const movies = [
    {
        name: "Salaar",
        language: "Telugu",
        genre: "Action / Drama",
        year: "2023",
        duration: "2h 55m",
        rating: "8.2 / 10",
        cast: "Prabhas, Prithviraj, Shruti Haasan",
        director: "Prashanth Neel",
        description: "A violent action drama starring Prabhas with intense world-building.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
        name: "Leo",
        language: "Tamil",
        genre: "Action / Thriller",
        year: "2023",
        duration: "2h 44m",
        rating: "7.8 / 10",
        cast: "Vijay, Trisha",
        director: "Lokesh Kanagaraj",
        description: "Thalapathy Vijay in a dark action thriller.",
        videoUrl: "https://www.w3schools.com/html/movie.mp4",
    },
    {
        name: "KGF",
        language: "Hindi",
        genre: "Action / Drama",
        year: "2023",
        duration: "2h 55m",
        rating: "8.2 / 10",
        cast: "Prabhas, Prithviraj, Shruti Haasan",
        director: "Prashanth Neel",
        description: "A violent action drama starring Prabhas with intense world-building.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
        name: "KGF 2",
        language: "Hindi  + Tamil",
        genre: "Action / Drama",
        year: "2023",
        duration: "2h 55m",
        rating: "8.2 / 10",
        cast: "Prabhas, Prithviraj, Shruti Haasan",
        director: "Prashanth Neel",
        description: "A violent action drama starring Prabhas with intense world-building.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
        name: "SALAAR 2 ",
        language: "Hindi  + Tamil",
        genre: "Action / Drama",
        year: "2023",
        duration: "2h 55m",
        rating: "8.2 / 10",
        cast: "Prabhas, Prithviraj, Shruti Haasan",
        director: "Prashanth Neel",
        description: "A violent action drama starring Prabhas with intense world-building.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
];

const MoviesContent = () => {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [playMovie, setPlayMovie] = useState(false);
    const [showInfo, setShowInfo] = useState(false);

    const handleChange = (e) => {
        const movie = movies.find((m) => m.name === e.target.value);
        setSelectedMovie(movie);
        setPlayMovie(false);
        setShowInfo(false);
    };

    return (
        <>
            <div className="movies-container">
                <h2 className="movies-title">Select a Movie</h2>

                <select className="movie-select" onChange={handleChange}>
                    <option value="">-- Choose Movie --</option>
                    {movies.map((movie, index) => (
                        <option key={index} value={movie.name}>
                            {movie.name}
                        </option>
                    ))}
                </select>

                {/* Movie Boilerplate */}
                {selectedMovie && !playMovie && (
                    <div className="movie-boiler">
                        <h3>{selectedMovie.name}</h3>

                        <p className="movie-meta">
                            {selectedMovie.language} • {selectedMovie.genre} • {selectedMovie.year}
                        </p>

                        <p className="movie-desc">{selectedMovie.description}</p>

                        <div className="movie-actions">
                            <button className="play-btn" onClick={() => setPlayMovie(true)}>
                                <i className="ri-play-fill"></i> Play
                            </button>
                            <button className="info-btn" onClick={() => setShowInfo(true)}>
                                <i className="ri-information-fill"></i> More Info
                            </button>
                        </div>
                    </div>
                )}

                {/* Movie Player */}
                {selectedMovie && playMovie && (
                    <div className="movie-player">
                        <video controls autoPlay>
                            <source src={selectedMovie.videoUrl} type="video/mp4" />
                        </video>

                        <button className="close-btn" onClick={() => setPlayMovie(false)}>
                            ✖ Close Player
                        </button>
                    </div>
                )}

                {/* MORE INFO MODAL */}
                {selectedMovie && showInfo && (
                    <div className="info-modal">
                        <div className="info-box">
                            <h3>{selectedMovie.name}</h3>

                            <p><strong>Language:</strong> {selectedMovie.language}</p>
                            <p><strong>Genre:</strong> {selectedMovie.genre}</p>
                            <p><strong>Year:</strong> {selectedMovie.year}</p>
                            <p><strong>Duration:</strong> {selectedMovie.duration}</p>
                            <p><strong>Rating:</strong> ⭐ {selectedMovie.rating}</p>
                            <p><strong>Director:</strong> {selectedMovie.director}</p>
                            <p><strong>Cast:</strong> {selectedMovie.cast}</p>

                            <p className="movie-desc">{selectedMovie.description}</p>

                            <button
                                className="close-btn"
                                onClick={() => setShowInfo(false)}
                            >
                                ✖ Close
                            </button>
                        </div>
                    </div>
                )}
            </div>


        </>
    );
};

export default MoviesContent;
