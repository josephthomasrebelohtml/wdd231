export function displayItems(placesData, placesId) {
    const places = document.querySelector(`#${placesId}`);
    
    placesData.attractions.forEach(place => {
        const card = document.createElement('section');

        const photoFigure = document.createElement('figure');
        const photo = document.createElement('img');
        photo.src = place.photo_url
        photo.alt = `photo of ${place.name}`;
        photo.loading = 'lazy';
        photo.width = '300';
        photo.height = '200';
        photoFigure.appendChild(photo);
        card.appendChild(photoFigure);

        const title = document.createElement('h2');
        title.innerHTML = `${place.name}`;
        card.appendChild(title);

        const address = document.createElement('address');
        address.innerHTML = `${place.address}`
        address.setAttribute('class', 'discover-address');
        card.appendChild(address);

        const description = document.createElement('p');
        description.innerHTML = `${place.description}`;
        card.appendChild(description);

        const button = document.createElement('button');
        button.innerHTML = `Learn More`;
        card.appendChild(button);

        places.appendChild(card);

    });
}