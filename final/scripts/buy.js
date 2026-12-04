import { displayCurrentYear } from "./year.mjs";
import { setDialogButtons } from "./dialogs.mjs";
import { displayBuyWelcome,setOrdersSent } from "./local-storage.mjs";

const adventurerOpenDialogId = 'adventurer-button';
const adventurerCloseDialogId = 'adventurer-close';
const adventurerDialogId = 'adventurer-dialog';

const comfortOpenDialogId = 'comfort-button';
const comfortCloseDialogId = 'comfort-close';
const comfortDialogId = 'comfort-dialog';

const premiumOpenDialogId = 'premium-button';
const premiumCloseDialogId = 'premium-close';
const premiumDialogId = 'premium-dialog';

const diamondOpenDialogId = 'diamond-button';
const diamondCloseDialogId = 'diamond-close';
const diamondDialogId = 'diamond-dialog';

const welcomeId = 'buy-welcome';

const form = document.querySelector('form');
form.addEventListener('submit', () => {
    setOrdersSent();
});

setDialogButtons(adventurerOpenDialogId, adventurerCloseDialogId, adventurerDialogId);
setDialogButtons(comfortOpenDialogId, comfortCloseDialogId, comfortDialogId);
setDialogButtons(premiumOpenDialogId, premiumCloseDialogId, premiumDialogId);
setDialogButtons(diamondOpenDialogId, diamondCloseDialogId, diamondDialogId);

displayBuyWelcome(welcomeId);
displayCurrentYear('currentYear');