import { Match } from "../../types";
import { BaseSportFormatter } from "../sportFormatter";

export class SetBasedSportFormatter extends BaseSportFormatter {
  constructor(private nameSeparator: string) {
    super();
  }

  formatName(match: Match): string | null {
    if (!this.hasParticipants(match)) {
      return null;
    }
    return `${match.participant1}${this.nameSeparator}${match.participant2}`;
  }

  formatScore(match: Match): string | null {
    if (!this.hasScore(match)) {
      return null;
    }

    const score = match.score as string;
    const parts = score.split(",");

    if (parts.length < 2) {
      return null;
    }

    if (!parts.every(this.isValidScoreFormat)) {
      return null;
    }

    const [mainScore, ...sets] = parts;
    const setStrings = sets.map(
      (setScore, index) => `set${index + 1} ${setScore}`
    );

    return `Main score: ${mainScore} (${setStrings.join(", ")})`;
  }

  private isValidScoreFormat(scoreString: string): boolean {
    return scoreString.includes(":") && scoreString.split(":").length === 2;
  }
}
