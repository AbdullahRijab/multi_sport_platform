import React from "react";

// Displays match data in a table format
const MatchTable = ({ matches }) => {
    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>

            {/* Table header */}
            <thead>
                <tr style={{ background: "#f3f4f6" }}>
                    <th style={cell}>Home</th>
                    <th style={cell}>Away</th>
                    <th style={cell}>Score</th>
                    <th style={cell}>Status</th>
                </tr>
            </thead>

            {/* Table body */}
            <tbody>
                {matches.map((m, i) => (
                    <tr key={i}>
                        <td style={cell}>{m.home}</td>
                        <td style={cell}>{m.away}</td>
                        <td style={cell}>{m.score}</td>
                        <td style={cell}>{m.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

// Reusable cell styling
const cell = {
    padding: 12,
    borderBottom: "1px solid #e5e7eb",
    textAlign: "center"
};

export default MatchTable;