const today = new Date()

export function displayCurrentYear(elementId) {
    document.querySelector(`#${elementId}`).innerHTML = `${today.getFullYear()}`;
}