import { EventParser } from "./parser/eventParser";
import { matches } from "./data/matches";

const parser = new EventParser();
const parsedEvents = parser.parseAll(matches);

console.log(JSON.stringify(parsedEvents, null, 2));
