import MatchPrediction from "../../components/analytics/MatchPrediction";

export default function FootballPrediction() {

    return (
        <div style={{ padding: 40 }}>

            <h1>Football Match Predictions ⚽</h1>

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