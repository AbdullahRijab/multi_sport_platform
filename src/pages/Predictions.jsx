import { NavLink, useNavigate } from "react-router-dom";
import "../styles/home.css";

// Main predictions navigation page
export default function Predictions() {

    const navigate = useNavigate();

    return (

        <div className="home-root">

            {/* NAVBAR */}
            <header className="navbar">
                <div className="nav-inner">

                    {/* Logo navigation */}
                    <div
                        className="brand"
                        onClick={() => navigate("/")}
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

            <main className="home-container">

                {/* HERO SECTION */}
                <section className="hero">
                    <h1>Match Predictions</h1>
                    <p>
                        Choose a sport to view predictive match analytics powered by Elo rating models.
                    </p>
                </section>

                {/* SPORT SELECTION */}
                <section className="sports-section">

                    {/* Football */}
                    <div
                        className="sport-card"
                        onClick={() => navigate("/predictions/football")}
                    >
                        <div className="icon">⚽</div>
                        <h3>Football Predictions</h3>
                        <p>Premier League prediction model</p>
                    </div>

                    {/* Basketball */}
                    <div
                        className="sport-card"
                        onClick={() => navigate("/predictions/basketball")}
                    >
                        <div className="icon">🏀</div>
                        <h3>Basketball Predictions</h3>
                        <p>NBA win probability analysis</p>
                    </div>

                    {/* Cricket */}
                    <div
                        className="sport-card"
                        onClick={() => navigate("/predictions/cricket")}
                    >
                        <div className="icon">🏏</div>
                        <h3>Cricket Predictions</h3>
                        <p>International match prediction model</p>
                    </div>

                </section>

            </main>

        </div>
    );
}