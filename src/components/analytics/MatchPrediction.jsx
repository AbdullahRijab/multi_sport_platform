import React from "react";
import { calculateWinProbability } from "../../utils/elo";
import {
    footballRatings,
    basketballRatings,
    cricketRatings
} from "../../data/teamRatings";

// Component for displaying match win probability
export default function MatchPrediction({ teamAName, teamBName }) {

    // Retrieve ratings from datasets
    const ratingA =
        footballRatings[teamAName] ||
        basketballRatings[teamAName] ||
        cricketRatings[teamAName];

    const ratingB =
        footballRatings[teamBName] ||
        basketballRatings[teamBName] ||
        cricketRatings[teamBName];

    // Calculate win probabilities using Elo model
    const probA = calculateWinProbability(ratingA, ratingB);
    const probB = (100 - probA).toFixed(1);

    return (
        <div
            style={{
                background: "#f3f4f6",
                padding: 25,
                borderRadius: 10,
                marginBottom: 25
            }}
        >
            <h3>{teamAName} vs {teamBName}</h3>

            {/* TEAM A PROBABILITY */}
            <p>{teamAName}: {probA}%</p>

            {/* Progress bar */}
            <div
                style={{
                    background: "#ddd",
                    height: 20,
                    borderRadius: 10
                }}
            >
                <div
                    style={{
                        width: `${probA}%`,
                        background: "#22c55e", // GREEN
                        height: "100%",
                        borderRadius: 10
                    }}
                ></div>
            </div>

            {/* TEAM B PROBABILITY */}
            <p style={{ marginTop: 15 }}>{teamBName}: {probB}%</p>

            <div
                style={{
                    background: "#ddd",
                    height: 20,
                    borderRadius: 10
                }}
            >
                <div
                    style={{
                        width: `${probB}%`,
                        background: "#ef4444", // RED
                        height: "100%",
                        borderRadius: 10
                    }}
                ></div>
            </div>

        </div>
    );
}