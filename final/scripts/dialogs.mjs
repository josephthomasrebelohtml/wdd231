export function setDialogButtons(openDialogButtonId, closeDialogButtonId,dialogId) {
    const openDialog = document.querySelector(`#${openDialogButtonId}`);
    const closeDialog = document.querySelector(`#${closeDialogButtonId}`);
    const dialog = document.querySelector(`#${dialogId}`);

    openDialog.addEventListener('click', () => {
        dialog.showModal(); 
    });
    closeDialog.addEventListener('click', () => {
        dialog.close(); 
    });
}