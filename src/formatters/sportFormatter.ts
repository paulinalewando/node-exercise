import { Match, ParsedEvent } from "../types";

export interface SportFormatter {
  formatName(match: Match): string | null;
  formatScore(match: Match): string | null;
}

export abstract class BaseSportFormatter implements SportFormatter {
  abstract formatName(match: Match): string | null;
  abstract formatScore(match: Match): string | null;

  protected hasParticipants(match: Match): boolean {
    return Boolean(match.participant1 && match.participant2);
  }

  protected hasScore(match: Match): boolean {
    return match.score !== undefined;
  }
}
