import React from "react";
import { Routes, Route } from "react-router-dom";

/* Import all pages */
import Home from "./pages/Home";
import SportsHub from "./pages/SportsHub";

import Football from "./pages/Football";
import Basketball from "./pages/Basketball";
import Cricket from "./pages/Cricket";

import Predictions from "./pages/Predictions";

import FootballPrediction from "./pages/predictions/FootballPrediction";
import BasketballPrediction from "./pages/predictions/BasketballPrediction";
import CricketPrediction from "./pages/predictions/CricketPrediction";

import Statistics from "./pages/Statistics";

/* Main application routing */
function App() {
  return (
    <Routes>

      {/* Home Page */}
      <Route path="/" element={<Home />} />

      {/* Sports Hub */}
      <Route path="/sports" element={<SportsHub />} />

      {/* Sports Pages */}
      <Route path="/football" element={<Football />} />
      <Route path="/basketball" element={<Basketball />} />
      <Route path="/cricket" element={<Cricket />} />

      {/* Predictions Hub */}
      <Route path="/predictions" element={<Predictions />} />

      {/* Prediction Pages */}
      <Route path="/predictions/football" element={<FootballPrediction />} />
      <Route path="/predictions/basketball" element={<BasketballPrediction />} />
      <Route path="/predictions/cricket" element={<CricketPrediction />} />

      {/* Statistics */}
      <Route path="/statistics" element={<Statistics />} />
    </Routes>
  );
}

export default App;