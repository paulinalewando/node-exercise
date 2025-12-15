import { Match, ParsedEvent } from "../types";
import { sportRegistry } from "../formatters/sportRegistry";

export class EventParser {
  parse(match: Match): ParsedEvent | null {
    const formatter = sportRegistry.get(match.sport);

    if (!formatter) {
      return null;
    }

    const name = formatter.formatName(match);
    const score = formatter.formatScore(match);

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
