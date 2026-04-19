import React from "react";
import {
    BarChart,
    Bar,
    LineChart,
    Line,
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

const performanceData = [
    { name: "Goals", value: 24 },
    { name: "Assists", value: 18 },
    { name: "Shots", value: 40 },
    { name: "Pass Accuracy", value: 85 }
];

const trendData = [
    { match: "Match 1", goals: 2 },
    { match: "Match 2", goals: 3 },
    { match: "Match 3", goals: 1 },
    { match: "Match 4", goals: 4 },
    { match: "Match 5", goals: 2 }
];

const possessionData = [
    { name: "Team Possession", value: 60 },
    { name: "Opponent Possession", value: 40 }
];

const COLORS = ["#4CAF50", "#FF5252"];

export default function FootballAnalytics() {

    return (

        <div style={{ marginTop: 60 }}>

            <h2 style={{ marginBottom: 30 }}>
                Football Analytics ⚽
            </h2>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
                gap: 30
            }}>

                {/* Performance Chart */}
                <div className="card">

                    <h3>Team Performance</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <BarChart data={performanceData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar dataKey="value" fill="#00c853" />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                {/* Goals Trend */}
                <div className="card">

                    <h3>Goals Trend</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <LineChart data={trendData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="match" />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="goals"
                                stroke="#4CAF50"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

                {/* Possession Chart */}
                <div className="card">

                    <h3>Possession Distribution</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <PieChart>

                            <Pie
                                data={possessionData}
                                dataKey="value"
                                outerRadius={100}
                                label
                            >

                                {possessionData.map((entry, index) => (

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

            {/* Prediction Model */}

            <div style={{ marginTop: 40 }}>
                <MatchPrediction
                    teamAName="Arsenal"
                    teamBName="Chelsea"
                />
            </div>

        </div>

    );

}