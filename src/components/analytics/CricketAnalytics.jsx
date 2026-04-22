import React from "react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

import MatchPrediction from "./MatchPrediction";

// Batting performance trend
const runTrend = [
    { match: "Match 1", runs: 45 },
    { match: "Match 2", runs: 78 },
    { match: "Match 3", runs: 63 },
    { match: "Match 4", runs: 89 },
    { match: "Match 5", runs: 54 }
];

// Player statistics
const playerStats = [
    { name: "Runs", value: 320 },
    { name: "Fours", value: 40 },
    { name: "Sixes", value: 18 },
    { name: "Strike Rate", value: 135 }
];

// Types of wickets taken
const wicketTypes = [
    { name: "Bowled", value: 30 },
    { name: "Caught", value: 45 },
    { name: "LBW", value: 15 },
    { name: "Run Out", value: 10 }
];

// Colour scheme
const COLORS = ["#ff4d4f", "#2196F3", "#FFC107", "#4CAF50"];

// Functional component for Cricket Analytics
export default function CricketAnalytics() {

    return (

        <div style={{ marginTop: 60 }}>

            <h2 style={{ marginBottom: 30 }}>
                Cricket Analytics 🏏
            </h2>

            {/* Grid layout */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
                gap: 30
            }}>

                {/* ================= LINE CHART ================= */}
                {/* Batting trend */}
                <div className="card">

                    <h3>Batting Trend</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <LineChart data={runTrend}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="match" />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="runs"
                                stroke="#ff4d4f"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

                {/* ================= BAR CHART ================= */}
                {/* Player performance */}
                <div className="card">

                    <h3>Player Performance</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <BarChart data={playerStats}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar dataKey="value" fill="#ff4d4f" />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                {/* ================= PIE CHART ================= */}
                {/* Wicket distribution */}
                <div className="card">

                    <h3>Wicket Distribution</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <PieChart>

                            <Pie
                                data={wicketTypes}
                                dataKey="value"
                                outerRadius={100}
                                label
                            >

                                {wicketTypes.map((entry, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* Prediction model */}
            <div style={{ marginTop: 40 }}>
                <MatchPrediction
                    teamAName="India"
                    teamBName="Australia"
                />
            </div>

        </div>

    );

}