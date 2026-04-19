// ELO Probability Calculator

export function calculateWinProbability(ratingA, ratingB) {

    // Prevent errors if rating is missing
    if (ratingA === undefined || ratingB === undefined) {
        return 50;
    }

    const probability =
        1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));

    // Convert to percentage
    const percentage = probability * 100;

    return Number(percentage.toFixed(1));
}