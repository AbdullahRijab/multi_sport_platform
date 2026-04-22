import SportPage from "../components/SportPage";
import CricketAnalytics from "../components/analytics/CricketAnalytics";

// Functional component for Cricket page
export default function Cricket() {

    // Match data (live, finished, upcoming)
    const matches = [
        { home: "India", away: "England", score: "253/7 (20.0) - 246/7 (20.0)", status: "FT" },
        { home: "India", away: "New Zealand", score: "255/5 (20.0) - 159 (19.0)", status: "FT" },
        { home: "Pakistan", away: "Bangladesh", score: "114 (30.4) - 115/2 (15.1)", status: "FT" },
        { home: "Pakistan", away: "Bangladesh", score: "0 - 0", status: "Live" },
        { home: "South Africa", away: "New Zealand", score: "-", status: "Upcoming" },
        { home: "Pakistan", away: "Bangladesh", score: "-", status: "Upcoming" }
    ];

    // Group standings
    const group1 = [
        { name: "South Africa", points: 6 },
        { name: "India", points: 4 },
        { name: "West Indies", points: 2 },
        { name: "Zimbabwe", points: 0 }
    ];

    const group2 = [
        { name: "England", points: 6 },
        { name: "New Zealand", points: 3 },
        { name: "Pakistan", points: 3 },
        { name: "Sri Lanka", points: 0 }
    ];

    // Statistics for dashboard
    const stats = [
        { label: "Matches Today", value: 0 },
        { label: "Top Batsman", value: "Virat Kohli" },
        { label: "Avg Run Rate", value: "46.85" },
        { label: "Cricket Wickets", value: 9 }
    ];

    return (
        <SportPage
            title="Cricket"
            themeColor="#1565c0"
            description="International cricket matches and stats"
            stats={stats}
            matches={matches}
            standingsGroups={[
                { title: "Group 1", teams: group1 },
                { title: "Group 2", teams: group2 }
            ]}
            analytics={<CricketAnalytics />} // Analytics component
        />
    );
}