export const detectDistress = (text) => {
    const keywords = ["scared", "don't know what to do", "please help", "I'm crying", "threatening me", "so worried", "ghabrahati hoon", "bhayam ga undi", "help me please"];
    return keywords.some(keyword => text.toLowerCase().includes(keyword.toLowerCase()));
};

export const calculateRisk = (crimeType, details = {}) => {
    let score = 0;

    const baseScores = {
        'upi': 40,
        'otp': 50,
        'sextortion': 85,
        'harassment': 60,
        'fake_profile': 30,
        'other': 20
    };

    score = baseScores[crimeType] || 0;

    if (details.amount > 10000) score += 10;
    if (details.distress) score += 5;
    if (details.threatLevel === 'high') score += 10;

    return Math.min(score, 100);
};

export const getPriorityLevel = (score) => {
    if (score >= 86) return "CRITICAL";
    if (score >= 71) return "HIGH";
    if (score >= 41) return "MEDIUM";
    return "LOW";
};
