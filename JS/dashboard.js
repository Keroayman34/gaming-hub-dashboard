const chooseBtn = document.getElementById('chooseBtn');
const closeBtn = document.getElementById('closeBtn');
const overlay = document.getElementById('gameOverlay');
const body = document.body;

// Function to handle state based on URL hash
function updateState() {
    if (window.location.hash === '#games') {
        overlay.classList.add('active');
        body.classList.add('dimmed');
    } else {
        overlay.classList.remove('active');
        body.classList.remove('dimmed');
    }
}

// Initial check on page load
window.addEventListener('load', () => {
    // If returning from a game (flag set), force hash to #games
    if (sessionStorage.getItem('showGameOverlay') === 'true') {
        window.location.hash = 'games';
        sessionStorage.removeItem('showGameOverlay'); // Clear flag
    }
    updateState();
});

// Listen for hash changes (Browser Back/Forward buttons)
window.addEventListener('hashchange', updateState);

// Choose Game Button: updates hash
chooseBtn.addEventListener('click', () => {
    window.location.hash = 'games';
});

// Back Button: simply goes back in history (which clears hash if previous state was no hash)
// or explicitly clears hash if no history.
closeBtn.addEventListener('click', () => {
    if (window.history.length > 1) {
        window.history.back();
    } else {
        window.location.hash = '';
    }
});

// Add click listeners to all game cards to set the flag just in case
const gameCards = document.querySelectorAll('.game-card');
gameCards.forEach(card => {
    card.addEventListener('click', () => {
        sessionStorage.setItem('showGameOverlay', 'true');
    });
});