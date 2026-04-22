import MatchPrediction from "../../components/analytics/MatchPrediction";

// Displays basketball predictions
export default function BasketballPrediction() {

    return (
        <div style={{ padding: 40 }}>

            <h1>Basketball Match Predictions 🏀</h1>

            <MatchPrediction
                teamAName="Lakers"
                teamBName="Warriors"
            />

            <MatchPrediction
                teamAName="Celtics"
                teamBName="Bulls"
            />

            <MatchPrediction
                teamAName="Nuggets"
                teamBName="Suns"
            />

        </div>
    );
}