export function displayParams(paramsData, firstNameId, lastNameId, emailId, phoneId, packageId, descriptionId) {
    document.querySelector(`#${firstNameId}`).innerHTML = `${paramsData.get('firstName')}`;
    document.querySelector(`#${lastNameId}`).innerHTML = `${paramsData.get('lastName')}`;
    document.querySelector(`#${emailId}`).innerHTML = `${paramsData.get('email')}`;
    document.querySelector(`#${phoneId}`).innerHTML = `${paramsData.get('phone')}`;
    document.querySelector(`#${packageId}`).innerHTML = `${paramsData.get('packageLevel')}`;
    document.querySelector(`#${descriptionId}`).innerHTML = `${paramsData.get('description')}`;
}