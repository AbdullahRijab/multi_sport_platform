export function calculateWinProbability(ratingA, ratingB) {

    const probabilityA =
        1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));

    const probabilityB =
        1 / (1 + Math.pow(10, (ratingA - ratingB) / 400));

    return {
        teamA: Math.round(probabilityA * 100),
        teamB: Math.round(probabilityB * 100)
    };
}