import { Match } from "../../types";
import { BaseSportFormatter } from "../sportFormatter";

export class BasketballFormatter extends BaseSportFormatter {
  formatName(match: Match): string | null {
    if (!this.hasParticipants(match)) {
      return null;
    }
    return `${match.participant1} - ${match.participant2}`;
  }

  formatScore(match: Match): string | null {
    if (!this.hasScore(match)) {
      return null;
    }

    const score = match.score as string[][];
    return score.flat().join(",");
  }
}
