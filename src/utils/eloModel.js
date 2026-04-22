// ===== ELO MODEL - WIN PROBABILITY CALCULATOR =====
// This function calculates win probabilities for two teams
// based on their Elo ratings.

export function calculateWinProbability(ratingA, ratingB) {

    // Calculate probability of Team A winning using Elo formula
    const probabilityA =
        1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));

    // Calculate probability of Team B winning
    // (inverse of Team A formula)
    const probabilityB =
        1 / (1 + Math.pow(10, (ratingA - ratingB) / 400));

    // Convert probabilities into percentages and round values
    return {
        teamA: Math.round(probabilityA * 100), // Team A win %
        teamB: Math.round(probabilityB * 100)  // Team B win %
    };
}