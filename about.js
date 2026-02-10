const cvBtn = document.getElementById('cvBtn');
const contactBtn = document.getElementById('contactBtn');

cvBtn.addEventListener('click', () => {
  alert('CV download coming soon 📄');
});

contactBtn.addEventListener('click', () => {
  window.location.href = 'contact.html';
});
