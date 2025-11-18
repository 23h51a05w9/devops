const counterEl = document.getElementById('counter');
const incrementBtn = document.getElementById('increment');


incrementBtn.addEventListener('click', () => {
const value = parseInt(counterEl.textContent, 10) || 0;
counterEl.textContent = value + 1;
});


// Export a function for potential unit testing (if running in Node + JSDOM, not used here)
function incrementStringCounter(s) {
const n = parseInt(s, 10);
if (Number.isNaN(n)) return '1';
return String(n + 1);
}


if (typeof module !== 'undefined' && module.exports) module.exports = { incrementStringCounter };