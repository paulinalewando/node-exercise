import { Match } from "../types";

function isValidScoreFormat(scoreString: string): boolean {
  return scoreString.includes(":") && scoreString.split(":").length === 2;
}

function formatSetBasedScore(score: string): string | null {
  const parts = score.split(",");

  if (parts.length !== 4) {
    return null;
  }

  if (!parts.every(isValidScoreFormat)) {
    return null;
  }

  const [mainScore, set1, set2, set3] = parts;
  return `Main score: ${mainScore} (set1 ${set1}, set2 ${set2}, set3 ${set3})`;
}

function formatBasketballScore(score: string[][]): string {
  return score.flat().join(",");
}

export function formatScore(match: Match): string | null {
  if (!match.score) {
    return null;
  }

  switch (match.sport) {
    case "soccer":
    case "handball":
      return match.score as string;

    case "volleyball":
    case "tennis":
      return formatSetBasedScore(match.score as string);

    case "basketball":
      return formatBasketballScore(match.score as string[][]);

    default:
      return null;
  }
}
