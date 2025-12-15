import { Match } from "../../types";
import { BaseSportFormatter } from "../sportFormatter";

export class SimpleSportFormatter extends BaseSportFormatter {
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
    return match.score as string;
  }
}
