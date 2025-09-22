const giftsBtn = document.getElementById('giftsBtn');
const megaMenu = document.getElementById('megaMenu');

giftsBtn.addEventListener('click', (e) => {
  e.preventDefault();
  megaMenu.classList.toggle('active');
});


document.addEventListener('click', (e) => {
  if (!megaMenu.contains(e.target) && !giftsBtn.contains(e.target)) {
    megaMenu.classList.remove('active');
  }
});










