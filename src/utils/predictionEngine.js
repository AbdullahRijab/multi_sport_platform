export function calculatePrediction(teamA, teamB) {

    const strengthA =
        (teamA.attack * 0.4) +
        (teamA.possession * 0.2) +
        (teamA.form * 0.4);

    const strengthB =
        (teamB.attack * 0.4) +
        (teamB.possession * 0.2) +
        (teamB.form * 0.4);

    const total = strengthA + strengthB;

    const teamAProb = Math.round((strengthA / total) * 100);
    const teamBProb = Math.round((strengthB / total) * 100);
    const drawProb = 100 - teamAProb - teamBProb;

    return {
        teamA: teamAProb,
        draw: drawProb,
        teamB: teamBProb
    };
}