import { describe, it, expect } from "vitest";
import { SimpleSportFormatter } from "./SimpleSportFormatter";
import { Match } from "../../types";

describe("SimpleSportFormatter", () => {
  describe("with dash separator", () => {
    const formatter = new SimpleSportFormatter(" - ");

    it("should format name with dash separator", () => {
      const match: Match = {
        sport: "soccer",
        participant1: "Chelsea",
        participant2: "Arsenal",
        score: "2:1",
      };
      expect(formatter.formatName(match)).toBe("Chelsea - Arsenal");
    });

    it("should format score as is", () => {
      const match: Match = {
        sport: "soccer",
        participant1: "Chelsea",
        participant2: "Arsenal",
        score: "2:1",
      };
      expect(formatter.formatScore(match)).toBe("2:1");
    });

    it("should return null when participants are missing", () => {
      const match: Match = {
        sport: "soccer",
        score: "2:1",
      };
      expect(formatter.formatName(match)).toBeNull();
    });

    it("should return null when score is missing", () => {
      const match: Match = {
        sport: "soccer",
        participant1: "Chelsea",
        participant2: "Arsenal",
      };
      expect(formatter.formatScore(match)).toBeNull();
    });
  });

  describe("with vs separator", () => {
    const formatter = new SimpleSportFormatter(" vs ");

    it("should format name with vs separator", () => {
      const match: Match = {
        sport: "handball",
        participant1: "Team A",
        participant2: "Team B",
        score: "30:25",
      };
      expect(formatter.formatName(match)).toBe("Team A vs Team B");
    });
  });
});
