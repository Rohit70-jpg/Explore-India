// Simple nav toggle for mobile
const btn = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if(btn && nav){
  btn.addEventListener('click', () => {
    const visible = nav.style.display === 'flex';
    nav.style.display = visible ? 'none' : 'flex';
  });
}

// Placeholder for future interactions
