// Global variables to store user data
let userData = {};

// Function to show a section with animation
function showSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.classList.remove('hidden');
    setTimeout(() => {
        section.classList.add('visible');
    }, 10);
}

// Function to hide a section with animation
function hideSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.classList.add('fade-out');
    setTimeout(() => {
        section.classList.remove('visible');
        section.classList.add('hidden');
        section.classList.remove('fade-out');
    }, 500);
}

// Function to show custom alert message
function showCustomAlert(message, duration = 3000) {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.id = 'custom-alert';
    alertDiv.innerText = message;
    alertDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background-color: #FFD84D;
        color: #000000;
        padding: 20px 30px;
        border-radius: 12px;
        font-size: 1.2rem;
        font-weight: 600;
        font-family: 'Poppins', sans-serif;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: alertFadeIn 0.3s ease-out;
    `;

    // Add fade-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes alertFadeIn {
            from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes alertFadeOut {
            from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            to { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        }
    `;
    document.head.appendChild(style);

    // Append to body
    document.body.appendChild(alertDiv);

    // Auto-remove after duration
    setTimeout(() => {
        alertDiv.style.animation = 'alertFadeOut 0.3s ease-out';
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 300);
    }, duration);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    // Show welcome message
    showSection('welcome');

    // After 3 seconds, hide welcome and show name input
    setTimeout(() => {
        hideSection('welcome');
        setTimeout(() => {
            showSection('name-input');
        }, 500);
    }, 3000);

    // Name input submission
    document.getElementById('name-submit').addEventListener('click', () => {
        const name = document.getElementById('name').value.trim();
        if (name) {
            userData.name = name;
            hideSection('name-input');
            setTimeout(() => {
                showSection('dob-input');
            }, 500);
        } else {
            alert('Please enter your name.');
        }
    });

    // DOB input submission
    document.getElementById('dob-submit').addEventListener('click', () => {
        const dob = document.getElementById('dob').value;
        if (dob) {
            userData.dob = dob;
            hideSection('dob-input');
            setTimeout(() => {
                showSection('height-input');
            }, 500);
        } else {
            alert('Please select your date of birth.');
        }
    });

    // Height input submission
    document.getElementById('height-submit').addEventListener('click', () => {
        const height = document.getElementById('height').value;
        if (height && height > 0) {
            userData.height = height;
            hideSection('height-input');
            setTimeout(() => {
                showSection('weight-input');
            }, 500);
        } else {
            alert('Please enter a valid height.');
        }
    });

    // Weight input submission
    document.getElementById('weight-submit').addEventListener('click', () => {
        const weight = document.getElementById('weight').value;
        if (weight && weight > 0) {
            userData.weight = weight;
            hideSection('weight-input');
            setTimeout(() => {
                showSection('level-selection');
            }, 500);
        } else {
            alert('Please enter a valid weight.');
        }
    });

    // Fitness level selection
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selected class from all cards
            cards.forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked card
            card.classList.add('selected');
            userData.level = card.dataset.level;

            // Save user data to localStorage
            localStorage.setItem('flexoraUserData', JSON.stringify(userData));

            // After selection, hide level selection and show final message
            setTimeout(() => {
                hideSection('level-selection');
                setTimeout(() => {
                    showSection('final-message');
                    // Redirect to home page after showing final message
                    setTimeout(() => {
                        window.location.href = 'home.html';
                    }, 2000);
                }, 500);
            }, 1000);
        });
    });

    // Viggu bhai link click handler
    document.getElementById('viggu-link').addEventListener('click', (e) => {
        e.preventDefault();
        showCustomAlert("Don't follow me, I'm Tsunami", 3000);
        setTimeout(() => {
            window.open('https://www.instagram.com/v_exh_/', '_blank');
        }, 3000);
    });

    // Optional: Log user data to console for debugging
    console.log('User Data:', userData);
});
