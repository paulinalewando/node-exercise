import { describe, it, expect } from "vitest";
import { BasketballFormatter } from "./BasketballFormatter";
import { Match } from "../../types";

describe("BasketballFormatter", () => {
  const formatter = new BasketballFormatter();

  describe("formatName", () => {
    it("should format name with dash separator", () => {
      const match: Match = {
        sport: "basketball",
        participant1: "GKS Tychy",
        participant2: "GKS Katowice",
        score: [
          ["9:7", "2:1"],
          ["5:3", "9:9"],
        ],
      };
      expect(formatter.formatName(match)).toBe("GKS Tychy - GKS Katowice");
    });

    it("should return null when participants are missing", () => {
      const match: Match = {
        sport: "basketball",
        score: [["9:7", "2:1"]],
      };
      expect(formatter.formatName(match)).toBeNull();
    });
  });

  describe("formatScore", () => {
    it("should flatten and join array scores", () => {
      const match: Match = {
        sport: "basketball",
        participant1: "Team A",
        participant2: "Team B",
        score: [
          ["9:7", "2:1"],
          ["5:3", "9:9"],
        ],
      };
      expect(formatter.formatScore(match)).toBe("9:7,2:1,5:3,9:9");
    });

    it("should handle different array sizes", () => {
      const match: Match = {
        sport: "basketball",
        participant1: "Team A",
        participant2: "Team B",
        score: [["10:5"], ["15:12", "8:8"]],
      };
      expect(formatter.formatScore(match)).toBe("10:5,15:12,8:8");
    });

    it("should return null when score is missing", () => {
      const match: Match = {
        sport: "basketball",
        participant1: "Team A",
        participant2: "Team B",
      };
      expect(formatter.formatScore(match)).toBeNull();
    });
  });
});
