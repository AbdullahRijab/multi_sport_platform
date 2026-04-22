import MatchPrediction from "../../components/analytics/MatchPrediction";

// Displays multiple football predictions
export default function FootballPrediction() {

    return (
        <div style={{ padding: 40 }}>

            <h1>Football Match Predictions ⚽</h1>

            {/* Individual match predictions */}
            <MatchPrediction
                teamAName="Arsenal"
                teamBName="Chelsea"
            />

            <MatchPrediction
                teamAName="Manchester City"
                teamBName="Liverpool"
            />

            <MatchPrediction
                teamAName="Tottenham"
                teamBName="Newcastle"
            />

        </div>
    );
}