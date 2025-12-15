import { describe, it, expect } from "vitest";
import { SetBasedSportFormatter } from "./SetBasedSportFormatter";
import { Match } from "../../types";

describe("SetBasedSportFormatter", () => {
  const formatter = new SetBasedSportFormatter(" - ");

  describe("formatName", () => {
    it("should format name with separator", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Germany",
        participant2: "France",
        score: "3:0,25:23,25:19,25:21",
      };
      expect(formatter.formatName(match)).toBe("Germany - France");
    });

    it("should return null when participants are missing", () => {
      const match: Match = {
        sport: "volleyball",
        score: "3:0,25:23,25:19,25:21",
      };
      expect(formatter.formatName(match)).toBeNull();
    });
  });

  describe("formatScore", () => {
    it("should format 3-set match", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Germany",
        participant2: "France",
        score: "3:0,25:23,25:19,25:21",
      };
      expect(formatter.formatScore(match)).toBe(
        "Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)"
      );
    });

    it("should format 4-set match", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Poland",
        participant2: "Brazil",
        score: "3:1,25:12,14:25,25:20,25:18",
      };
      expect(formatter.formatScore(match)).toBe(
        "Main score: 3:1 (set1 25:12, set2 14:25, set3 25:20, set4 25:18)"
      );
    });

    it("should format 5-set match", () => {
      const match: Match = {
        sport: "tennis",
        participant1: "Player A",
        participant2: "Player B",
        score: "3:2,6:4,3:6,7:5,4:6,6:3",
      };
      expect(formatter.formatScore(match)).toBe(
        "Main score: 3:2 (set1 6:4, set2 3:6, set3 7:5, set4 4:6, set5 6:3)"
      );
    });

    it("should return null for invalid format (too few parts)", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Team A",
        participant2: "Team B",
        score: "3:0",
      };
      expect(formatter.formatScore(match)).toBeNull();
    });

    it("should return null for invalid score format", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Team A",
        participant2: "Team B",
        score: "invalid,25:23,25:19,25:21",
      };
      expect(formatter.formatScore(match)).toBeNull();
    });

    it("should return null when score is missing", () => {
      const match: Match = {
        sport: "volleyball",
        participant1: "Team A",
        participant2: "Team B",
      };
      expect(formatter.formatScore(match)).toBeNull();
    });
  });
});
