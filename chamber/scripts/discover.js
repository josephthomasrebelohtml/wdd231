import { places } from "../data/places.mjs";
import { displayItems } from "./discover-cards.mjs";
import { displayWelcomeMessage, addVisitDate } from "./discover-storage.mjs";

displayItems(places, "discover-cards");

displayWelcomeMessage('discover-welcome');

addVisitDate();

