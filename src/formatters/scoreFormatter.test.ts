import { describe, it, expect } from "vitest";
import { formatScore } from "./scoreFormatter";
import { Match } from "../types";

describe("formatScore", () => {
  describe("soccer", () => {
    it("should return score as is", () => {
      const match: Match = {
        sport: "soccer",
        score: "2:1",
      };
      expect(formatScore(match)).toBe("2:1");
    });
  });

  describe("handball", () => {
    it("should return score as is", () => {
      const match: Match = {
        sport: "handball",
        score: "34:26",
      };
      expect(formatScore(match)).toBe("34:26");
    });
  });

  describe("volleyball", () => {
    it("should format set-based score", () => {
      const match: Match = {
        sport: "volleyball",
        score: "3:0,25:23,25:19,25:21",
      };
      expect(formatScore(match)).toBe(
        "Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)"
      );
    });

    it("should return null for invalid format", () => {
      const match: Match = {
        sport: "volleyball",
        score: "invalid",
      };
      expect(formatScore(match)).toBeNull();
    });
  });

  describe("tennis", () => {
    it("should format set-based score", () => {
      const match: Match = {
        sport: "tennis",
        score: "2:1,7:6,6:3,6:7",
      };
      expect(formatScore(match)).toBe(
        "Main score: 2:1 (set1 7:6, set2 6:3, set3 6:7)"
      );
    });

    it("should return null for invalid format", () => {
      const match: Match = {
        sport: "tennis",
        score: "invalid",
      };
      expect(formatScore(match)).toBeNull();
    });
  });

  describe("basketball", () => {
    it("should flatten and join array scores", () => {
      const match: Match = {
        sport: "basketball",
        score: [
          ["9:7", "2:1"],
          ["5:3", "9:9"],
        ],
      };
      expect(formatScore(match)).toBe("9:7,2:1,5:3,9:9");
    });

    it("should handle different array sizes", () => {
      const match: Match = {
        sport: "basketball",
        score: [["10:5"], ["15:12", "8:8"]],
      };
      expect(formatScore(match)).toBe("10:5,15:12,8:8");
    });
  });

  describe("missing score", () => {
    it("should return null when score is undefined", () => {
      const match: Match = {
        sport: "ski jumping",
      };
      expect(formatScore(match)).toBeNull();
    });
  });
});
