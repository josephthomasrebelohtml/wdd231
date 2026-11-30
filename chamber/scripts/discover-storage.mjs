let visitDate = window.localStorage.getItem("visitDateLs") || 0;
let today = new Date();
const msToDays = 86400000;




export function addVisitDate() {
    localStorage.setItem('visitDateLs', JSON.stringify(today));
}
export function displayWelcomeMessage(welcomeId) {
    const welcomeMessageId = document.querySelector(`#${welcomeId}`);
    if (visitDate == 0) {
        welcomeMessageId.innerHTML = `Welcome! Let us know if you have any questions.`
        return;
    }

    const savedDate = new Date(JSON.parse(visitDate));
    
    if ((today.getTime() - savedDate.getTime()) < msToDays) {
        welcomeMessageId.innerHTML = `Back so soon! Awesome!`;
    } else {
        const todayToUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
        const savedDateToUtc = Date.UTC(savedDate.getFullYear(), savedDate.getMonth(), savedDate.getDate());

        const differenceInDays = Math.floor((todayToUtc - savedDateToUtc) / msToDays);

        if (differenceInDays == 1) {
            welcomeMessageId.innerHTML = `You last visited 1 day ago.`;
        } else {
            welcomeMessageId.innerHTML = `You last visited ${differenceInDays} days ago.`;
        }
    }
}