import { Sport } from "../types";
import { SportFormatter } from "./sportFormatter";
import { SimpleSportFormatter } from "./sports/SimpleSportFormatter";
import { SetBasedSportFormatter } from "./sports/SetBasedSportFormatter";
import { BasketballFormatter } from "./sports/BasketballFormatter";

class SportFormatterRegistry {
  private formatters: Map<Sport, SportFormatter> = new Map();

  register(sport: Sport, formatter: SportFormatter): void {
    this.formatters.set(sport, formatter);
  }

  get(sport: Sport): SportFormatter | undefined {
    return this.formatters.get(sport);
  }

  has(sport: Sport): boolean {
    return this.formatters.has(sport);
  }
}

const registry = new SportFormatterRegistry();

registry.register("soccer", new SimpleSportFormatter(" - "));
registry.register("handball", new SimpleSportFormatter(" vs "));
registry.register("volleyball", new SetBasedSportFormatter(" - "));
registry.register("tennis", new SetBasedSportFormatter(" vs "));
registry.register("basketball", new BasketballFormatter());

export { registry as sportRegistry };
