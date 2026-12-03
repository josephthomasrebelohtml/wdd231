export function displayRandomCards(desiredNumber,dataAttribute,cardsId) {
    const cards = document.querySelector(`#${cardsId}`);
    const sectionFromData = dataAttribute;

    for (let index = 0; index < desiredNumber; index++) {
        const randomNumber = Math.floor(Math.random() * sectionFromData.length);
        const element = sectionFromData[randomNumber];
        sectionFromData.splice(randomNumber, 1);

        const createdCard = createPlaceCard(element);
        cards.appendChild(createdCard)
        
    }
}

export function setButtonFunctions(buttonAllId, buttonSubOneId, buttonSubTwoId, foodsOrPlaces, data, cardsId, buttonsId) {
    createExploreButtons(buttonsId);
    const buttonAll = document.querySelector(`#${buttonAllId}`);
    const buttonSubOne = document.querySelector(`#${buttonSubOneId}`);
    const buttonSubTwo = document.querySelector(`#${buttonSubTwoId}`);
    buttonAll.innerHTML = 'All';


    if (foodsOrPlaces == "places") {
        buttonSubOne.innerHTML = 'Outdoors';
        buttonSubTwo.innerHTML = 'Indoors';

        buttonAll.addEventListener('click', () => {
            displayExplorePlaces(data,cardsId); 
        });
        buttonSubOne.addEventListener('click', () => {
            const filteredOutdoorList = data.filter((place) => place.locationType == "Outdoors");
            displayExplorePlaces(filteredOutdoorList, cardsId);
        });
        buttonSubTwo.addEventListener('click', () => {
            const filteredIndoorList = data.filter((place) => place.locationType == "Indoors");
            displayExplorePlaces(filteredIndoorList, cardsId);
        });
    } else {
        buttonSubOne.innerHTML = 'Savoury';
        buttonSubTwo.innerHTML = 'Sweet';

        buttonAll.addEventListener('click', () => {
            displayFoodCards(data, cardsId);
        });
        buttonSubOne.addEventListener('click', () => {
            const filteredSavouryList = data.filter((food) => food.type == "Savoury");
            displayFoodCards(filteredSavouryList, cardsId);
        });
        buttonSubTwo.addEventListener('click', () => {
            const filteredSweetList = data.filter((food) => food.type == "Sweet");
            displayFoodCards(filteredSweetList, cardsId);
        });
        


    }
}

export function displayExplorePlaces(data, cardsId) {
    const cards = document.querySelector(`#${cardsId}`);
    cards.innerHTML = "";

    const placesData = data;
    placesData.forEach(place => {
        cards.appendChild(createPlaceCard(place));
    });
}

export function displayFoodCards(data, cardsId) {
    const cards = document.querySelector(`#${cardsId}`);
    cards.innerHTML = "";

    const foodsData = data;
    foodsData.forEach(food => {
        cards.appendChild(createFoodCard(food))
    });
}


function createFoodCard(data) {
    const card = document.createElement('section');

    const foodTitle = document.createElement('h3');
    foodTitle.innerHTML = `${data.name}`;
    card.appendChild(foodTitle);

    const photo = document.createElement('img');
    photo.src = `images/${data.image}`;
    photo.alt = `photo of ${data.name} in ${data.state}`;
    photo.loading = 'lazy';
    photo.width = '275';
    photo.height = '183';
    card.appendChild(photo);

    const state = document.createElement('p');
    state.innerHTML = `<span>From: </span>${data.state}`
    card.appendChild(state);

    const ingredients = document.createElement('p');
    ingredients.setAttribute('class', 'food-ingredients');
    ingredients.innerHTML = `<span>Main Ingredients: </span>${data.ingredients}`;
    card.appendChild(ingredients);

    return card;
}

function createPlaceCard(data) {
    const card = document.createElement('section');

    const placeTitle = document.createElement('h3');
    placeTitle.innerHTML = `${data.name}`;
    card.appendChild(placeTitle);

    const photo = document.createElement('img');
    photo.src = `images/${data.image}`;
    photo.alt = `photo of ${data.name} in ${data.state}`;
    photo.loading = 'lazy';
    photo.width = '275';
    photo.height = '183';
    card.appendChild(photo);

    const state = document.createElement('p');
    state.innerHTML = `<span>State: </span>${data.state}`
    card.appendChild(state);

    const description = document.createElement('p');
    description.setAttribute('class', 'place-description');
    description.innerHTML = `${data.locationDescription}`;
    card.appendChild(description);
    
    return card;
}

function createExploreButtons(buttonsId) {
    const buttonsDiv = document.querySelector(`#${buttonsId}`);
    buttonsDiv.innerHTML = "";
    const buttonAll = document.createElement('button');
    buttonAll.setAttribute('type', 'button');
    buttonAll.setAttribute('id', 'sub-filter-one');
    buttonAll.setAttribute('class', 'sub-filter-option');
    buttonsDiv.appendChild(buttonAll);

    const buttonSubOne = document.createElement('button');
    buttonSubOne.setAttribute('type', 'button');
    buttonSubOne.setAttribute('id', 'sub-filter-two');
    buttonSubOne.setAttribute('class', 'sub-filter-option');
    buttonsDiv.appendChild(buttonSubOne);

    const buttonSubTwo = document.createElement('button');
    buttonSubTwo.setAttribute('type', 'button');
    buttonSubTwo.setAttribute('id', 'sub-filter-three');
    buttonSubTwo.setAttribute('class', 'sub-filter-option');
    buttonsDiv.appendChild(buttonSubTwo);
}