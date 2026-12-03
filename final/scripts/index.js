import { displayCurrentYear } from "./year.mjs";
import { getData } from "./fetch.mjs";
import { displayRandomCards } from "./cards.mjs";

const dataUrl = "https://josephthomasrebelohtml.github.io/wdd231/final/data/info.json";



const data = await getData(dataUrl);
const cardsId = "index-cards";


displayCurrentYear('currentYear');
displayRandomCards(3,data.places, cardsId);