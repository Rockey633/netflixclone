import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import './Navbar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'remixicon/fonts/remixicon.css';

const Navbar = ({ setIsLoggedIn }) => {
    const [showSearch, setShowSearch] = useState(false);
    const [searchText, setSearchText] = useState("");
    const navigate = useNavigate();

    const searchData = [
        "Dark",
        "Stranger Things",
        "Money Heist",
        "Squid Game",
        "The Witcher",
        "Breaking Bad",
        "Narcos",
        "Game of Thrones",
        "The Dark Knight"
    ];

    const filteredResults = searchData.filter(item =>
        item.toLowerCase().includes(searchText.toLowerCase())
    );

    const handleLogout = () => {
        setIsLoggedIn(false);
        navigate("/");
    };

    return (
        <div className="netflix-navbar">

            <div className="navbar__logo">
                <h1>NETFLIX</h1>
            </div>

            <div className="navbar__links">
                <Link to="/home">Home</Link>
                <Link to="/shows">Shows</Link>
                <Link to="/movies">Movies</Link>
                <Link to="/games">Games</Link>
                <Link to="/newpopular">New & Popular</Link>
                <Link to="/mylist">My List</Link>
                <Link to="/browse">Browse by Languages</Link>
            </div>

            <div className="navbar__right">
                {/* Search Icon */}
                <i
                    className="ri-search-line"
                    onClick={() => {
                        setShowSearch(!showSearch);
                        setSearchText("");
                    }}
                    style={{ cursor: 'pointer' }}
                ></i>

                {/* Search Box */}
                {showSearch && (
                    <div className="search-box">
                        <input
                            type="text"
                            className="navbar__search"
                            placeholder="Titles, people, genres"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            autoFocus
                        />

                        {searchText && (
                            <div className="search-results">
                                {filteredResults.length > 0 ? (
                                    filteredResults.map((item, index) => (
                                        <p key={index}>{item}</p>
                                    ))
                                ) : (
                                    <p>No results found</p>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Logout */}
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>

        </div>
    );
};

export default Navbar;
