const themeBtn = document.getElementById('themeBtn');
let darkMode = true;

themeBtn.addEventListener('click', () => {
  darkMode = !darkMode;

  if (!darkMode) {
    document.body.style.background = '#f5f5f5';
    document.body.style.color = '#000';
    themeBtn.textContent = '🌙';
  } else {
    document.body.style.background =
      'radial-gradient(circle at top, #1b1f3b, #050814)';
    document.body.style.color = '#fff';
    themeBtn.textContent = '☀';
  }
});
