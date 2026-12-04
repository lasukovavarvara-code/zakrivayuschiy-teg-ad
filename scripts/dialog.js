const openButton = document.querySelector('[data-dialog-open]');
const dialog = document.querySelector('.dialog');

openButton.addEventListener('click', () => dialog.showModal());
