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


function createFoodCard(data) {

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