import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Components & Pages
import Navbar from './Components/Navbar.js';
import Login from './Pages/Login';

import Home from './Components/Home';
import HomeContent from './Pages/HomeContent';
import MoviesContent from './Pages/MoviesContent.js';
import GamesContent from './Pages/GamesContent.js';
import NewpopularContent from './Pages/NewpopularContent.js';
import MyListContent from './Pages/MyListContent.js';
import BrowseByLanguage from "./Pages/BrowseByLanguage.js";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>

      {/* Navbar sirf login ke baad dikhega */}
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}

      <Routes>

        {/* Login Route */}
        <Route
          path="/"
          element={
            isLoggedIn
              ? <Navigate to="/home" replace />
              : <Login setIsLoggedIn={setIsLoggedIn} />
          }
        />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={isLoggedIn ? <Home /> : <Navigate to="/" replace />}
        />

        <Route
          path="/shows"
          element={isLoggedIn ? <HomeContent /> : <Navigate to="/" replace />}
        />

        <Route
          path="/movies"
          element={isLoggedIn ? <MoviesContent /> : <Navigate to="/" replace />}
        />

        <Route
          path="/games"
          element={isLoggedIn ? <GamesContent /> : <Navigate to="/" replace />}
        />

        <Route
          path="/newpopular"
          element={isLoggedIn ? <NewpopularContent /> : <Navigate to="/" replace />}
        />

        <Route
          path="/mylist"
          element={isLoggedIn ? <MyListContent /> : <Navigate to="/" replace />}
        />

        <Route
          path="/browse"
          element={isLoggedIn ? <BrowseByLanguage /> : <Navigate to="/" replace />}
        />

        {/* Unknown routes → Login */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;
