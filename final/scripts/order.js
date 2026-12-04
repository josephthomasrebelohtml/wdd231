import { displayCurrentYear } from "./year.mjs";
import { setNameLocalStorage,displayOrders } from "./local-storage.mjs";
import { displayParams } from "./params.mjs";
const params = new URLSearchParams(window.location.search);

const firstNameId = 'first-name';
const lastNameId = 'last-name';
const emailId = 'email-address';
const phoneId = 'phone-number';
const packageTierId = 'package-tier';
const travelDetailsId = 'travel-details';

const ordersId = 'orders';


displayParams(params,firstNameId,lastNameId,emailId,phoneId,packageTierId,travelDetailsId);
displayOrders(ordersId);

displayCurrentYear('currentYear');
setNameLocalStorage(params.get('firstName'), params.get('lastName'));

