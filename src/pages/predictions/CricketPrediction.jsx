import MatchPrediction from "../../components/analytics/MatchPrediction";

// Displays cricket predictions
export default function CricketPrediction() {

    return (
        <div style={{ padding: 40 }}>

            <h1>Cricket Match Predictions 🏏</h1>

            <MatchPrediction
                teamAName="India"
                teamBName="Australia"
            />

            <MatchPrediction
                teamAName="England"
                teamBName="Pakistan"
            />

            <MatchPrediction
                teamAName="South Africa"
                teamBName="New Zealand"
            />

        </div>
    );
}