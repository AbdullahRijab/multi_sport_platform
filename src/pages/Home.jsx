import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

// import "../styles/home.css";

// Functional component for the Home page
const Home = () => {

    // Hook used to programmatically navigate between routes
    const navigate = useNavigate();

    // Static data representing key platform statistics
    // Used to dynamically render overview cards
    const platformStats = [
        { label: "Sports Covered", value: 3 },
        { label: "Teams Analysed", value: 62 },
        { label: "Matches Tracked", value: 124 },
        { label: "Predictions Generated", value: 340 }
    ];

    return (
        <div className="home-root">

            {/* ================= NAVBAR ================= */}
            <header className="navbar">
                <div className="nav-inner">

                    {/* Platform branding (clickable - returns to homepage) */}
                    <div
                        className="brand"
                        onClick={() => navigate("/")} // Mouse click navigation
                        role="button"
                        tabIndex={0} // Enables keyboard focus
                        onKeyDown={(e) => (e.key === "Enter" ? navigate("/") : null)} // Keyboard accessibility
                    >
                        Multi-Sport Platform
                    </div>

                    {/* Navigation links using React Router */}
                    <nav className="links">
                        <NavLink to="/" end className="nav-link">Home</NavLink>
                        <NavLink to="/sports" className="nav-link">Sports</NavLink>
                        <NavLink to="/predictions" className="nav-link">Predictions</NavLink>
                        <NavLink to="/statistics" className="nav-link">Statistics</NavLink>
                    </nav>

                </div>
            </header>

            <main className="home-container">

                {/* ================= HERO SECTION ================= */}
                {/* Displays main title and description of the platform */}
                <section className="hero">
                    <h1>Sports Analytics Dashboard</h1>
                    <p>
                        Real-time statistics and predictive analytics for Football, Basketball and Cricket
                    </p>
                </section>

                {/* ================= PLATFORM OVERVIEW ================= */}
                {/* Dynamically renders key statistics using map() */}
                <section className="features">
                    <h2>Platform Overview</h2>

                    <div className="feature-grid">

                        {platformStats.map((stat, index) => (

                            // Each card displays a stat value and its label
                            <div key={index} className="feature-card">
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </div>

                        ))}

                    </div>
                </section>

                {/* ================= QUICK ACCESS SECTION ================= */}
                {/* Provides navigation shortcuts to main platform features */}
                <section className="sports-section">

                    {/* Card linking to Sports Hub */}
                    <div
                        className="sport-card"
                        onClick={() => navigate("/sports")} // Navigate to sports page
                    >
                        <div className="icon">🏟️</div>
                        <h3>Sports Hub</h3>
                        <p>Explore football, basketball and cricket analytics</p>
                    </div>

                    {/* Card linking to Predictions page */}
                    <div
                        className="sport-card"
                        onClick={() => navigate("/predictions")} // Navigate to predictions page
                    >
                        <div className="icon">🔮</div>
                        <h3>Predictions</h3>
                        <p>View match win probabilities</p>
                    </div>

                    {/* Card linking to Statistics page */}
                    <div
                        className="sport-card"
                        onClick={() => navigate("/statistics")} // Navigate to statistics page
                    >
                        <div className="icon">📊</div>
                        <h3>Statistics</h3>
                        <p>Explore team and player analytics</p>
                    </div>

                </section>

            </main>

        </div>
    );
};

// Exporting the component for use in routing
export default Home;