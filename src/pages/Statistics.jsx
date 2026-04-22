import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/home.css";

// Statistics dashboard page
const Statistics = () => {

    const navigate = useNavigate();

    // Platform-wide stats
    const stats = [
        { label: "Matches Tracked", value: 124 },
        { label: "Football Teams", value: 20 },
        { label: "Basketball Teams", value: 30 },
        { label: "Cricket Teams", value: 12 }
    ];

    // Top teams per sport
    const footballTop = [
        { name: "Arsenal", points: 67 },
        { name: "Manchester City", points: 60 },
        { name: "Manchester United", points: 51 }
    ];

    const basketballTop = [
        { name: "Thunder", points: 51 },
        { name: "Spurs", points: 48 },
        { name: "Lakers", points: 40 }
    ];

    const cricketTop = [
        { name: "South Africa", points: 6 },
        { name: "India", points: 4 },
        { name: "England", points: 6 }
    ];

    return (
        <div className="home-root">

            {/* NAVBAR */}
            <header className="navbar">
                <div className="nav-inner">

                    <div
                        className="brand"
                        onClick={() => navigate("/")}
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
                    <h1>Sports Analytics</h1>
                    <p>Performance insights across multiple sports leagues.</p>
                </section>

                {/* GLOBAL METRICS */}
                <section className="features">

                    <h2>Platform Metrics</h2>

                    <div className="feature-grid">

                        {stats.map((s, i) => (
                            <div key={i} className="feature-card">
                                <h3>{s.value}</h3>
                                <p>{s.label}</p>
                            </div>
                        ))}

                    </div>

                </section>

                {/* TOP TEAMS */}
                <section style={{ marginTop: 50 }}>

                    <h2 style={{ marginBottom: 20 }}>Top Teams</h2>

                    {/* Displays top teams per sport */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
                        gap: 30
                    }}>

                        <div className="card">
                            <h3>Football</h3>
                            {footballTop.map((team, i) => (
                                <p key={i}>{team.name} — {team.points} pts</p>
                            ))}
                        </div>

                        <div className="card">
                            <h3>Basketball</h3>
                            {basketballTop.map((team, i) => (
                                <p key={i}>{team.name} — {team.points} pts</p>
                            ))}
                        </div>

                        <div className="card">
                            <h3>Cricket</h3>
                            {cricketTop.map((team, i) => (
                                <p key={i}>{team.name} — {team.points} pts</p>
                            ))}
                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
};

export default Statistics;