import { describe, it, expect, beforeEach } from "vitest";
import { EventParser } from "./eventParser";
import { Match } from "../types";

describe("EventParser", () => {
  let parser: EventParser;

  beforeEach(() => {
    parser = new EventParser();
  });

  describe("parse", () => {
    it("should parse a valid soccer match", () => {
      const match: Match = {
        sport: "soccer",
        participant1: "Chelsea",
        participant2: "Arsenal",
        score: "2:1",
      };
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Chelsea - Arsenal",
        score: "2:1",
      });
    });

    it("should parse a valid tennis match with 3 sets", () => {
      const match: Match = {
        sport: "tennis",
        participant1: "Maria Sharapova",
        participant2: "Serena Williams",
        score: "2:1,7:6,6:3,6:7",
      };
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Maria Sharapova vs Serena Williams",
        score: "Main score: 2:1 (set1 7:6, set2 6:3, set3 6:7)",
      });
    });

    it("should parse a valid volleyball match with 3 sets", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Germany",
        participant2: "France",
        score: "3:0,25:23,25:19,25:21",
      };
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Germany - France",
        score: "Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)",
      });
    });

    it("should parse a valid volleyball match with 4 sets", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Poland",
        participant2: "Brazil",
        score: "3:1,25:12,14:25,25:20,25:18",
      };
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Poland - Brazil",
        score:
          "Main score: 3:1 (set1 25:12, set2 14:25, set3 25:20, set4 25:18)",
      });
    });

    it("should parse a valid handball match", () => {
      const match: Match = {
        sport: "handball",
        participant1: "Pogoń Szczeciń",
        participant2: "Azoty Puławy",
        score: "34:26",
      };
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Pogoń Szczeciń vs Azoty Puławy",
        score: "34:26",
      });
    });

    it("should parse a valid basketball match", () => {
      const match: Match = {
        sport: "basketball",
        participant1: "GKS Tychy",
        participant2: "GKS Katowice",
        score: [
          ["9:7", "2:1"],
          ["5:3", "9:9"],
        ],
      };
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "GKS Tychy - GKS Katowice",
        score: "9:7,2:1,5:3,9:9",
      });
    });

    it("should return null for invalid match (missing participants)", () => {
      const match: Match = {
        sport: "ski jumping",
      };
      const result = parser.parse(match);
      expect(result).toBeNull();
    });

    it("should return null for match with missing score", () => {
      const match: Match = {
        sport: "soccer",
        participant1: "Team A",
        participant2: "Team B",
      };
      const result = parser.parse(match);
      expect(result).toBeNull();
    });

    it("should return null for unsupported sport", () => {
      const match: Match = {
        sport: "ski jumping",
        participant1: "Athlete A",
        participant2: "Athlete B",
        score: "120.5",
      };
      const result = parser.parse(match);
      expect(result).toBeNull();
    });
  });

  describe("parseAll", () => {
    it("should parse all valid matches and filter out invalid ones", () => {
      const matches: Match[] = [
        {
          sport: "soccer",
          participant1: "Chelsea",
          participant2: "Arsenal",
          score: "2:1",
        },
        {
          sport: "volleyball",
          participant1: "Germany",
          participant2: "France",
          score: "3:0,25:23,25:19,25:21",
        },
        {
          sport: "ski jumping",
        },
      ];

      const results = parser.parseAll(matches);
      expect(results).toHaveLength(2);
      expect(results[0]).toEqual({
        name: "Chelsea - Arsenal",
        score: "2:1",
      });
      expect(results[1]).toEqual({
        name: "Germany - France",
        score: "Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)",
      });
    });

    it("should return empty array for all invalid matches", () => {
      const matches: Match[] = [
        { sport: "ski jumping" },
        { sport: "soccer", participant1: "Team A" },
      ];

      const results = parser.parseAll(matches);
      expect(results).toHaveLength(0);
    });

    it("should handle empty array", () => {
      const results = parser.parseAll([]);
      expect(results).toHaveLength(0);
    });

    it("should parse the complete example dataset correctly", () => {
      const matches: Match[] = [
        {
          sport: "soccer",
          participant1: "Chelsea",
          participant2: "Arsenal",
          score: "2:1",
        },
        {
          sport: "volleyball",
          participant1: "Germany",
          participant2: "France",
          score: "3:0,25:23,25:19,25:21",
        },
        {
          sport: "volleyball",
          participant1: "Poland",
          participant2: "Brazil",
          score: "3:1,25:12,14:25,25:20,25:18",
        },
        {
          sport: "handball",
          participant1: "Pogoń Szczeciń",
          participant2: "Azoty Puławy",
          score: "34:26",
        },
        {
          sport: "basketball",
          participant1: "GKS Tychy",
          participant2: "GKS Katowice",
          score: [
            ["9:7", "2:1"],
            ["5:3", "9:9"],
          ],
        },
        {
          sport: "tennis",
          participant1: "Maria Sharapova",
          participant2: "Serena Williams",
          score: "2:1,7:6,6:3,6:7",
        },
        {
          sport: "ski jumping",
        },
      ];

      const results = parser.parseAll(matches);
      expect(results).toEqual([
        {
          name: "Chelsea - Arsenal",
          score: "2:1",
        },
        {
          name: "Germany - France",
          score: "Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)",
        },
        {
          name: "Poland - Brazil",
          score:
            "Main score: 3:1 (set1 25:12, set2 14:25, set3 25:20, set4 25:18)",
        },
        {
          name: "Pogoń Szczeciń vs Azoty Puławy",
          score: "34:26",
        },
        {
          name: "GKS Tychy - GKS Katowice",
          score: "9:7,2:1,5:3,9:9",
        },
        {
          name: "Maria Sharapova vs Serena Williams",
          score: "Main score: 2:1 (set1 7:6, set2 6:3, set3 6:7)",
        },
      ]);
    });
  });
});
