import { Match, ParsedEvent } from "../types";
import { formatEventName } from "../formatters/nameFormatter";
import { formatScore } from "../formatters/scoreFormatter";

export class EventParser {
  parse(match: Match): ParsedEvent | null {
    const name = formatEventName(match);
    const score = formatScore(match);

    if (!name || !score) {
      return null;
    }

    return { name, score };
  }

  parseAll(matches: Match[]): ParsedEvent[] {
    return matches
      .map((match) => this.parse(match))
      .filter((event): event is ParsedEvent => event !== null);
  }
}
