import { describe, it, expect } from "vitest";
import { formatEventName } from "./nameFormatter";
import { Match } from "../types";

describe("formatEventName", () => {
  it("should format soccer match with dash separator", () => {
    const match: Match = {
      sport: "soccer",
      participant1: "Chelsea",
      participant2: "Arsenal",
    };
    expect(formatEventName(match)).toBe("Chelsea - Arsenal");
  });

  it("should format tennis match with vs separator", () => {
    const match: Match = {
      sport: "tennis",
      participant1: "Maria Sharapova",
      participant2: "Serena Williams",
    };
    expect(formatEventName(match)).toBe("Maria Sharapova vs Serena Williams");
  });

  it("should format volleyball match with dash separator", () => {
    const match: Match = {
      sport: "volleyball",
      participant1: "Germany",
      participant2: "France",
    };
    expect(formatEventName(match)).toBe("Germany - France");
  });

  it("should format handball match with vs separator", () => {
    const match: Match = {
      sport: "handball",
      participant1: "Pogoń Szczeciń",
      participant2: "Azoty Puławy",
    };
    expect(formatEventName(match)).toBe("Pogoń Szczeciń vs Azoty Puławy");
  });

  it("should format basketball match with dash separator", () => {
    const match: Match = {
      sport: "basketball",
      participant1: "GKS Tychy",
      participant2: "GKS Katowice",
    };
    expect(formatEventName(match)).toBe("GKS Tychy - GKS Katowice");
  });

  it("should return null when participant1 is missing", () => {
    const match: Match = {
      sport: "soccer",
      participant2: "Arsenal",
    };
    expect(formatEventName(match)).toBeNull();
  });

  it("should return null when participant2 is missing", () => {
    const match: Match = {
      sport: "soccer",
      participant1: "Chelsea",
    };
    expect(formatEventName(match)).toBeNull();
  });

  it("should return null when both participants are missing", () => {
    const match: Match = {
      sport: "ski jumping",
    };
    expect(formatEventName(match)).toBeNull();
  });
});
