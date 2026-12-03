import { displayCurrentYear } from "./year.mjs";
import { getData } from "./fetch.mjs";
import { displayExplorePlaces,displayFoodCards,setButtonFunctions } from "./cards.mjs";

const dataUrl = "https://josephthomasrebelohtml.github.io/wdd231/final/data/info.json";

const data = await getData(dataUrl);

const cardsId = "explore-cards";
const buttonsId = "sub-filters";

const foodsFilter = document.querySelector('#foods');
const placesFilter = document.querySelector('#locations');

const subFilterOneId = "sub-filter-one";
const subFilterTwoId = "sub-filter-two";
const subFilterThreeId = "sub-filter-three";



displayExplorePlaces(data.places, cardsId);

setButtonFunctions(subFilterOneId, subFilterTwoId, subFilterThreeId, 'places', data.places, cardsId, buttonsId);

foodsFilter.addEventListener('click', () => {
    displayFoodCards(data.foods, cardsId);
    setButtonFunctions(subFilterOneId, subFilterTwoId, subFilterThreeId, 'foods', data.foods, cardsId, buttonsId);
})

placesFilter.addEventListener('click', () => {
    displayExplorePlaces(data.places, cardsId);
    setButtonFunctions(subFilterOneId, subFilterTwoId, subFilterThreeId, 'places', data.places, cardsId, buttonsId);
})




displayCurrentYear('currentYear');
