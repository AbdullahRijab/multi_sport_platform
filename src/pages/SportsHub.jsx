// src/pages/SportsHub.jsx
import React from "react";
import "../styles/sportshub.css";
import "../styles/home.css";
import { useNavigate, NavLink } from "react-router-dom";

// Functional component for the Sports Hub page
const SportsHub = () => {

    // Hook for programmatic navigation
    const navigate = useNavigate();

    // Array containing sports data (name, route, image, theme colour)
    const sports = [
        {
            name: "Football",
            route: "/football",
            image: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6",
            color: "#16a34a"
        },
        {
            name: "Basketball",
            route: "/basketball",
            image: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
            color: "#ea580c"
        },
        {
            name: "Cricket",
            route: "/cricket",
            image: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff",
            color: "#2563eb"
        }
    ];

    return (

        <div className="home-root">

            {/* ================= NAVBAR ================= */}
            <header className="navbar">
                <div className="nav-inner">

                    {/* Clickable brand (returns to homepage) */}
                    <div
                        className="brand"
                        onClick={() => navigate("/")}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === "Enter" ? navigate("/") : null)}
                    >
                        Multi-Sport Platform
                    </div>

                    {/* Navigation links */}
                    <nav className="links">
                        <NavLink to="/" end className="nav-link">Home</NavLink>
                        <NavLink to="/sports" className="nav-link">Sports</NavLink>
                        <NavLink to="/predictions" className="nav-link">Predictions</NavLink>
                        <NavLink to="/statistics" className="nav-link">Statistics</NavLink>
                    </nav>

                </div>
            </header>

            {/* ================= MAIN CONTENT ================= */}
            <div className="sports-hub-container">

                {/* HERO SECTION */}
                <section className="hero">

                    <h1>
                        Explore Sports Analytics
                    </h1>

                    <p>
                        Live scores, performance insights, and data-driven sports intelligence
                    </p>

                </section>


                {/* ================= SPORTS CARDS ================= */}
                {/* Dynamically render cards for each sport */}
                <section className="sports-grid">

                    {sports.map((sport) => (

                        <div
                            key={sport.name}
                            className="sports-card"
                            style={{ backgroundImage: `url(${sport.image})` }}
                            onClick={() => navigate(sport.route)} // Navigate to selected sport page
                        >

                            {/* Overlay colour for styling */}
                            <div
                                className="sports-card-overlay"
                                style={{ backgroundColor: sport.color }}
                            />

                            {/* Card content */}
                            <div className="sports-card-content">

                                <h2>{sport.name}</h2>

                                <p>View analytics →</p>

                            </div>

                        </div>

                    ))}

                </section>

            </div>

        </div>

    );
};

// Export component
export default SportsHub;