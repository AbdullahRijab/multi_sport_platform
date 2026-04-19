import { useEffect, useState } from "react";
import SportPage from "../components/SportPage";
import FootballAnalytics from "../components/analytics/FootballAnalytics";
import { getLiveMatches } from "../services/sportsApi";

export default function Football() {

    const [matches, setMatches] = useState([]);

    useEffect(() => {

        async function loadMatches() {

            try {

                const data = await getLiveMatches();

                const formatted = data.map(match => ({
                    home: match.teams.home.name,
                    away: match.teams.away.name,
                    score: `${match.goals.home ?? 0} - ${match.goals.away ?? 0}`,
                    status: match.fixture.status.short
                }));

                setMatches(formatted);

            } catch (error) {

                console.log("API error:", error);

                // fallback matches if API fails
                setMatches([
                    { home: "Aston Villa", away: "Chelsea", score: "1 - 4", status: "FT" },
                    { home: "Newcastle", away: "Manchester United", score: "2 - 1", status: "FT" },
                    { home: "Tottenham", away: "Crystal Palace", score: "1 - 3", status: "FT" },
                    { home: "Burnley", away: "Bournemouth", score: "0 - 0", status: "Live" },
                    { home: "Sunderland", away: "Brighton", score: "0 - 0", status: "Live" },
                    { home: "Chelsea", away: "Newcastle", score: "0 - 1", status: "Live" },
                    { home: "Arsenal", away: "Everton", score: "-", status: "Upcoming" },
                    { home: "West Ham", away: "Manchester City", score: "-", status: "Upcoming" },
                    { home: "Crystal Palace", away: "Leeds", score: "-", status: "Upcoming" }
                ]);

            }

        }

        loadMatches();

    }, []);

    const teams = [
        { name: "Arsenal", points: 67 },
        { name: "Manchester City", points: 60 },
        { name: "Manchester United", points: 51 },
        { name: "Aston Villa", points: 51 },
        { name: "Chelsea", points: 48 },
        { name: "Liverpool", points: 48 },
        { name: "Brentford", points: 44 },
        { name: "Everton", points: 43 },
        { name: "Bournemouth", points: 40 },
        { name: "Fulham", points: 40 }
    ];

    const stats = [
        { label: "Matches Today", value: matches.length },
        { label: "Top Scorer", value: "Erling Haaland" },
        { label: "Possession Avg", value: "54%" },
        { label: "Goals Today", value: 8 }
    ];

    return (

        <SportPage
            title="Football"
            themeColor="#4CAF50"
            description="Live football matches and standings"
            stats={stats}
            matches={matches}
            teams={teams}
            analytics={<FootballAnalytics />}
        />

    );

}