import React from "react";
import Tabs from "./Tabs";
import MatchTable from "./MatchTable";
import Leaderboard from "./Leaderboard";

const SportPage = ({
    title,
    themeColor,
    description,
    stats,
    matches,
    teams,
    standingsGroups,
    analytics
}) => {

    const matchesTab = (
        <MatchTable matches={matches} />
    );

    const standingsTab = (
        <div style={{ display: "grid", gap: 30 }}>

            {standingsGroups &&
                standingsGroups.map((group, index) => (
                    <div key={index}>
                        <h2>{group.title}</h2>
                        <Leaderboard teams={group.teams} />
                    </div>
                ))}

            {!standingsGroups && teams && (
                <Leaderboard teams={teams} />
            )}

        </div>
    );

    const analyticsTab = analytics;

    return (
        <div style={{ padding: 40 }}>

            {/* HEADER */}
            <div
                className="card"
                style={{
                    background: themeColor,
                    marginBottom: 35
                }}
            >
                <h1>{title}</h1>
                <p>{description}</p>
            </div>

            {/* STATS */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
                    gap: 20,
                    marginBottom: 30
                }}
            >
                {stats.map((s, i) => (
                    <div key={i} className="stat-card">
                        <h3>{s.label}</h3>
                        <p style={{ fontSize: 22, fontWeight: "bold" }}>
                            {s.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* TABS */}
            <Tabs
                tabs={[
                    {
                        label: "Matches",
                        content: matchesTab
                    },
                    {
                        label: "Standings",
                        content: standingsTab
                    },
                    {
                        label: "Analytics",
                        content: analyticsTab
                    }
                ]}
            />

        </div>
    );
};

export default SportPage;