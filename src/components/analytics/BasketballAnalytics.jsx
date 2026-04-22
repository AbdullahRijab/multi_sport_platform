import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

import MatchPrediction from "./MatchPrediction";

// Player performance statistics
const statData = [
    { name: "Points", value: 32 },
    { name: "Rebounds", value: 12 },
    { name: "Assists", value: 9 },
    { name: "Steals", value: 4 }
];

// Trend of points scored across games
const trendData = [
    { game: "Game 1", points: 25 },
    { game: "Game 2", points: 30 },
    { game: "Game 3", points: 28 },
    { game: "Game 4", points: 34 },
    { game: "Game 5", points: 29 }
];

// Shot type distribution
const shotDistribution = [
    { name: "2PT", value: 45 },
    { name: "3PT", value: 35 },
    { name: "Free Throw", value: 20 }
];

// Chart colours
const COLORS = ["#FF8042", "#0088FE", "#00C49F"];

// Functional component for Basketball Analytics
export default function BasketballAnalytics() {

    return (

        <div style={{ marginTop: 60 }}>

            <h2 style={{ marginBottom: 30 }}>
                Basketball Analytics 🏀
            </h2>

            {/* Grid layout */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
                gap: 30
            }}>

                {/* ================= BAR CHART ================= */}
                {/* Player statistics */}
                <div className="card">

                    <h3>Player Statistics</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <BarChart data={statData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar dataKey="value" fill="#FF8042" />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                {/* ================= LINE CHART ================= */}
                {/* Points trend over games */}
                <div className="card">

                    <h3>Points Trend</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <LineChart data={trendData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="game" />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="points"
                                stroke="#FF8042"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

                {/* ================= PIE CHART ================= */}
                {/* Shot distribution */}
                <div className="card">

                    <h3>Shot Distribution</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <PieChart>

                            <Pie
                                data={shotDistribution}
                                dataKey="value"
                                outerRadius={100}
                                label
                            >

                                {shotDistribution.map((entry, index) => (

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
                    teamAName="Lakers"
                    teamBName="Warriors"
                />
            </div>

        </div>

    );

}