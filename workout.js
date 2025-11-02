// Initialize workout page
document.addEventListener('DOMContentLoaded', function() {
    setupBackButton();
});

// Setup back button functionality
function setupBackButton() {
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            window.location.href = 'home.html';
        });
    }
}
