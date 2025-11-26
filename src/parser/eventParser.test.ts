import { describe, it, expect, beforeEach } from "vitest";
import { EventParser } from "./eventParser";
import { Match } from "../types";
import { matches } from "../data/matches";

describe("EventParser", () => {
  let parser: EventParser;

  beforeEach(() => {
    parser = new EventParser();
  });

  describe("parse", () => {
    it("should parse a valid soccer match", () => {
      const match = matches[0];
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Chelsea - Arsenal",
        score: "2:1",
      });
    });

    it("should parse a valid tennis match", () => {
      const match = matches[4];
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Maria Sharapova vs Serena Williams",
        score: "Main score: 2:1 (set1 7:6, set2 6:3, set3 6:7)",
      });
    });

    it("should parse a valid volleyball match", () => {
      const match = matches[1];
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Germany - France",
        score: "Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)",
      });
    });

    it("should parse a valid handball match", () => {
      const match = matches[2];
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "Pogoń Szczeciń vs Azoty Puławy",
        score: "34:26",
      });
    });

    it("should parse a valid basketball match", () => {
      const match = matches[3];
      const result = parser.parse(match);
      expect(result).toEqual({
        name: "GKS Tychy - GKS Katowice",
        score: "9:7,2:1,5:3,9:9",
      });
    });

    it("should return null for invalid match (missing participants)", () => {
      const match = matches[5];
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
  });

  describe("parseAll", () => {
    it("should parse all valid matches and filter out invalid ones", () => {
      const matchesToParse = matches.slice(0, 2).concat([matches[5]]);

      const results = parser.parseAll(matchesToParse);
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
      const matchesToParse: Match[] = [
        { sport: "ski jumping" },
        { sport: "soccer", participant1: "Team A" },
      ];

      const results = parser.parseAll(matchesToParse);
      expect(results).toHaveLength(0);
    });

    it("should handle empty array", () => {
      const results = parser.parseAll([]);
      expect(results).toHaveLength(0);
    });

    it("should parse the complete example dataset correctly", () => {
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
