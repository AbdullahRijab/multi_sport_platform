import React from "react";

// Displays ranking table for teams
const Leaderboard = ({ teams }) => {

    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>

            {/* Table header */}
            <thead>
                <tr style={{ background: "#f3f4f6" }}>
                    <th style={cell}>Rank</th>
                    <th style={cell}>Team</th>
                    <th style={cell}>Points</th>
                </tr>
            </thead>

            {/* Table body */}
            <tbody>
                {teams.map((team, i) => (
                    <tr key={i}>
                        <td style={cell}>{i + 1}</td> {/* Ranking */}
                        <td style={cell}>{team.name}</td>
                        <td style={cell}>{team.points}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

// Shared cell style
const cell = {
    padding: 12,
    borderBottom: "1px solid #e5e7eb",
    textAlign: "center"
};

export default Leaderboard;