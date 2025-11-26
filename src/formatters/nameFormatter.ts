import { Match, Sport } from "../types";

const NAME_SEPARATORS: Record<Sport, string> = {
  soccer: " - ",
  volleyball: " - ",
  basketball: " - ",
  tennis: " vs ",
  handball: " vs ",
  "ski jumping": "",
};

export function formatEventName(match: Match): string | null {
  if (!match.participant1 || !match.participant2) {
    return null;
  }

  const separator = NAME_SEPARATORS[match.sport];
  return `${match.participant1}${separator}${match.participant2}`;
}
