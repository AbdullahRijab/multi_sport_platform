import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

// import "../styles/home.css";

const Home = () => {

    const navigate = useNavigate();

    const platformStats = [
        { label: "Sports Covered", value: 3 },
        { label: "Teams Analysed", value: 62 },
        { label: "Matches Tracked", value: 124 },
        { label: "Predictions Generated", value: 340 }
    ];

    return (
        <div className="home-root">

            {/* NAVBAR */}
            <header className="navbar">
                <div className="nav-inner">

                    <div
                        className="brand"
                        onClick={() => navigate("/")}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === "Enter" ? navigate("/") : null)}
                    >
                        Multi-Sport Platform
                    </div>

                    <nav className="links">
                        <NavLink to="/" end className="nav-link">Home</NavLink>
                        <NavLink to="/sports" className="nav-link">Sports</NavLink>
                        <NavLink to="/predictions" className="nav-link">Predictions</NavLink>
                        <NavLink to="/statistics" className="nav-link">Statistics</NavLink>
                    </nav>

                </div>
            </header>

            <main className="home-container">

                {/* HERO */}
                <section className="hero">
                    <h1>Sports Analytics Dashboard</h1>
                    <p>
                        Real-time statistics and predictive analytics for Football, Basketball and Cricket
                    </p>
                </section>

                {/* PLATFORM OVERVIEW */}
                <section className="features">
                    <h2>Platform Overview</h2>

                    <div className="feature-grid">

                        {platformStats.map((stat, index) => (

                            <div key={index} className="feature-card">
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </div>

                        ))}

                    </div>
                </section>

                {/* QUICK ACCESS */}
                <section className="sports-section">

                    <div
                        className="sport-card"
                        onClick={() => navigate("/sports")}
                    >
                        <div className="icon">🏟️</div>
                        <h3>Sports Hub</h3>
                        <p>Explore football, basketball and cricket analytics</p>
                    </div>

                    <div
                        className="sport-card"
                        onClick={() => navigate("/predictions")}
                    >
                        <div className="icon">🔮</div>
                        <h3>Predictions</h3>
                        <p>View match win probabilities</p>
                    </div>

                    <div
                        className="sport-card"
                        onClick={() => navigate("/statistics")}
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

export default Home;