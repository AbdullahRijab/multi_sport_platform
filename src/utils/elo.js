// ===== ELO WIN PROBABILITY FUNCTION =====

export function calculateWinProbability(ratingA, ratingB) {

    // If ratings are missing, return neutral probability
    if (ratingA === undefined || ratingB === undefined) {
        return 50;
    }

    // Elo probability formula
    const probability =
        1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));

    // Convert to percentage
    const percentage = probability * 100;

    return Number(percentage.toFixed(1));
}