export type Sport = 'soccer' | 'volleyball' | 'handball' | 'basketball' | 'tennis' | 'ski jumping';

export interface Match {
  sport: Sport;
  participant1?: string;
  participant2?: string;
  score?: string | string[][];
}

export interface ParsedEvent {
  name: string;
  score: string;
}

