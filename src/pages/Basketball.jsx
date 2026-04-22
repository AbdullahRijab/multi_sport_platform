import SportPage from "../components/SportPage";
import BasketballAnalytics from "../components/analytics/BasketballAnalytics";

// Functional component for Basketball page
export default function Basketball() {

    // Static match data
    const matches = [
        { home: "Knicks", away: "Jazz", score: "134 - 117", status: "FT" },
        { home: "Hornets", away: "Kings", score: "117 - 109", status: "FT" },
        { home: "Rockets", away: "Nuggets", score: "93 - 129", status: "FT" },
        { home: "Timberwolves", away: "Clippers", score: "128 - 153", status: "FT" },
        { home: "Wizards", away: "Magic", score: "-", status: "Upcoming" },
        { home: "Suns", away: "Pacers", score: "-", status: "Upcoming" },
        { home: "76ers", away: "Pistons", score: "-", status: "Upcoming" }
    ];

    // Eastern Conference standings
    const easternTeams = [
        { name: "Pistons", points: 46 },
        { name: "Celtics", points: 43 },
        { name: "Knicks", points: 42 },
        { name: "Cavaliers", points: 40 },
        { name: "Heat", points: 37 },
        { name: "Magic", points: 36 },
        { name: "Raptors", points: 36 },
        { name: "76ers", points: 35 },
        { name: "Hawks", points: 34 },
        { name: "Hornets", points: 34 },
        { name: "Bucks", points: 27 },
        { name: "Bulls", points: 27 },
        { name: "Nets", points: 17 },
        { name: "Wizards", points: 16 },
        { name: "Pacers", points: 15 }
    ];

    // Western Conference standings
    const westernTeams = [
        { name: "Thunder", points: 51 },
        { name: "Spurs", points: 48 },
        { name: "Rockets", points: 40 },
        { name: "Lakers", points: 40 },
        { name: "Nuggets", points: 40 },
        { name: "Timberwolves", points: 40 },
        { name: "Suns", points: 38 },
        { name: "Clippers", points: 33 },
        { name: "Warriors", points: 32 },
        { name: "Trail Blazers", points: 31 },
        { name: "Grizzlies", points: 23 },
        { name: "Pelicans", points: 22 },
        { name: "Mavericks", points: 21 },
        { name: "Jazz", points: 20 },
        { name: "Kings", points: 16 }
    ];

    // Key statistics
    const stats = [
        { label: "Games Tonight", value: 5 },
        { label: "Top Scorer", value: "Lebron James" },
        { label: "3PT Accuracy", value: "49.1%" },
        { label: "Fast Break Points", value: 29 }
    ];

    return (
        <SportPage
            title="Basketball"
            themeColor="#d96a2b"
            description="NBA scores and analytics"
            stats={stats}
            matches={matches}
            standingsGroups={[
                { title: "Eastern Conference", teams: easternTeams },
                { title: "Western Conference", teams: westernTeams }
            ]}
            analytics={<BasketballAnalytics />} // Analytics visualisation
        />
    );
}