// Load existing data from localStorage or initialize empty
let sampleData = JSON.parse(localStorage.getItem('flexoraProgressData')) || {
    calories: {
        day: [],
        month: []
    },
    protein: {
        day: [],
        month: []
    },
    carbs: {
        day: [],
        month: []
    },
    fats: {
        day: [],
        month: []
    },
    weight: {
        day: [],
        month: []
    }
};

// Chart instances
let charts = {};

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

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    initializeCharts();
    setupToggleButtons();
    setupAddProgressButton();
    setupModal();
    setupClearModal();
    setupSortModal();
    setupQuitModal();

    // Viggu bhai link click handler
    document.getElementById('viggu-link').addEventListener('click', (e) => {
        e.preventDefault();
        showCustomAlert("Don't follow me, I'm Tsunami", 3000);
        setTimeout(() => {
            window.open('https://www.instagram.com/v_exh_/', '_blank');
        }, 3000);
    });
});

// Load user data from localStorage
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('flexoraUserData')) || {};

    document.getElementById('user-name').textContent = userData.name || 'User';
    document.getElementById('user-age').textContent = calculateAge(userData.dob) || '-';
    document.getElementById('user-height').textContent = userData.height ? `${userData.height} cm` : '-';
    document.getElementById('user-weight').textContent = userData.weight ? `${userData.weight} kg` : '-';
}

// Calculate age from DOB
function calculateAge(dob) {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

// Initialize all charts
function initializeCharts() {
    const chartConfigs = [
        { id: 'calories-chart', data: sampleData.calories, label: 'Calories', color: '#FFD84D' },
        { id: 'protein-chart', data: sampleData.protein, label: 'Protein (g)', color: '#FFD84D' },
        { id: 'carbs-chart', data: sampleData.carbs, label: 'Carbs (g)', color: '#FFD84D' },
        { id: 'fats-chart', data: sampleData.fats, label: 'Fats (g)', color: '#FFD84D' },
        { id: 'weight-chart', data: sampleData.weight, label: 'Weight (kg)', color: '#FFD84D' }
    ];

    chartConfigs.forEach(config => {
        createChart(config.id, config.data, config.label, config.color);
    });
}

// Create individual chart
function createChart(canvasId, data, label, color) {
    const ctx = document.getElementById(canvasId).getContext('2d');

    charts[canvasId] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: generateLabels('day'),
            datasets: [{
                label: label,
                data: data.day,
                backgroundColor: color,
                borderColor: color,
                borderWidth: 1,
                borderRadius: 4,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f0f0'
                    },
                    ticks: {
                        color: '#666'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#666',
                        font: {
                            size: 11
                        },
                        maxRotation: 0,
                        minRotation: 0
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Generate labels for charts
function generateLabels(period) {
    if (period === 'day') {
        return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    } else {
        return Array.from({length: 30}, (_, i) => `${i + 1}`);
    }
}

// Setup toggle button functionality
function setupToggleButtons() {
    document.querySelectorAll('.toggle-buttons').forEach(container => {
        container.addEventListener('click', function(e) {
            if (e.target.tagName === 'BUTTON') {
                const period = e.target.dataset.period;
                const card = e.target.closest('.chart-card');
                const canvasId = card.querySelector('canvas').id;

                // Update active button
                card.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');

                // Update chart
                updateChart(canvasId, period);
            }
        });
    });
}

// Setup Add Progress button functionality
function setupAddProgressButton() {
    const addProgressBtn = document.getElementById('add-progress-btn');
    if (addProgressBtn) {
        addProgressBtn.addEventListener('click', function() {
            openModal();
        });
    }

    // Setup Clear Data button functionality
    const clearDataBtn = document.getElementById('clear-data-btn');
    if (clearDataBtn) {
        clearDataBtn.addEventListener('click', function() {
            openClearModal();
        });
    }

    // Setup Sort Data button functionality
    const sortDataBtn = document.getElementById('sort-data-btn');
    if (sortDataBtn) {
        sortDataBtn.addEventListener('click', function() {
            openSortModal();
        });
    }

    // Setup Quit button functionality
    const quitBtn = document.getElementById('quit-btn');
    if (quitBtn) {
        quitBtn.addEventListener('click', function() {
            openQuitModal();
        });
    }

    // Setup Workout Plan button functionality
    const workoutPlanBtn = document.getElementById('workout-plan-btn');
    if (workoutPlanBtn) {
        workoutPlanBtn.addEventListener('click', function() {
            window.location.href = 'workout.html';
        });
    }
}

// Setup modal functionality
function setupModal() {
    const modal = document.getElementById('progress-modal');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('progress-form');

    // Close modal when clicking X
    closeBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        saveProgress();
    });

    // Show weight input only on Saturdays
    const today = new Date();
    const isSaturday = today.getDay() === 6; // 0 = Sunday, 6 = Saturday
    const weightGroup = document.getElementById('weight-group');
    if (isSaturday) {
        weightGroup.style.display = 'block';
    } else {
        weightGroup.style.display = 'none';
    }
}

// Setup clear modal functionality
function setupClearModal() {
    const clearModal = document.getElementById('clear-modal');
    const closeClearBtn = document.querySelector('.close-clear-modal');
    const clearTodayBtn = document.getElementById('clear-today-btn');
    const clearMonthBtn = document.getElementById('clear-month-btn');

    // Close clear modal when clicking X
    closeClearBtn.addEventListener('click', closeClearModal);

    // Close clear modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === clearModal) {
            closeClearModal();
        }
    });

    // Handle clear today button
    clearTodayBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear today\'s data? This action cannot be undone.')) {
            clearTodayData();
            closeClearModal();
        }
    });

    // Handle clear month button
    clearMonthBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all monthly data? This action cannot be undone.')) {
            clearMonthlyData();
            closeClearModal();
        }
    });
}

// Setup sort modal functionality
function setupSortModal() {
    const sortModal = document.getElementById('sort-modal');
    const closeSortBtn = document.querySelector('.close-sort-modal');
    const sortForm = document.getElementById('sort-form');

    // Close sort modal when clicking X
    closeSortBtn.addEventListener('click', closeSortModal);

    // Close sort modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === sortModal) {
            closeSortModal();
        }
    });

    // Handle sort form submission
    sortForm.addEventListener('submit', function(e) {
        e.preventDefault();
        applySort();
    });
}

// Setup quit modal functionality
function setupQuitModal() {
    const quitModal = document.getElementById('quit-modal');
    const closeQuitBtn = document.querySelector('.close-quit-modal');
    const confirmQuitBtn = document.getElementById('confirm-quit-btn');
    const cancelQuitBtn = document.getElementById('cancel-quit-btn');

    // Close quit modal when clicking X
    closeQuitBtn.addEventListener('click', closeQuitModal);

    // Close quit modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === quitModal) {
            closeQuitModal();
        }
    });

    // Handle confirm quit button
    confirmQuitBtn.addEventListener('click', function() {
        if (confirm('This will permanently delete ALL your data and reset you as a new user. Are you absolutely sure?')) {
            quitApp();
        }
    });

    // Handle cancel quit button
    cancelQuitBtn.addEventListener('click', closeQuitModal);
}

// Open modal
function openModal() {
    const modal = document.getElementById('progress-modal');
    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('progress-modal');
    modal.style.display = 'none';
    // Reset form
    document.getElementById('progress-form').reset();
}

// Open clear modal
function openClearModal() {
    const clearModal = document.getElementById('clear-modal');
    clearModal.style.display = 'block';
}

// Close clear modal
function closeClearModal() {
    const clearModal = document.getElementById('clear-modal');
    clearModal.style.display = 'none';
}

// Open sort modal
function openSortModal() {
    const sortModal = document.getElementById('sort-modal');
    sortModal.style.display = 'block';
}

// Close sort modal
function closeSortModal() {
    const sortModal = document.getElementById('sort-modal');
    sortModal.style.display = 'none';
    // Reset form
    document.getElementById('sort-form').reset();
}

// Open quit modal
function openQuitModal() {
    const quitModal = document.getElementById('quit-modal');
    quitModal.style.display = 'block';
}

// Close quit modal
function closeQuitModal() {
    const quitModal = document.getElementById('quit-modal');
    quitModal.style.display = 'none';
}

// Save progress data
function saveProgress() {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const dayOfMonth = today.getDate();

    // Get form values
    const calories = parseFloat(document.getElementById('calories-input').value);
    const protein = parseFloat(document.getElementById('protein-input').value);
    const carbs = parseFloat(document.getElementById('carbs-input').value);
    const fats = parseFloat(document.getElementById('fats-input').value);
    const weight = parseFloat(document.getElementById('weight-input').value);

    // Validate required fields
    if (!calories || !protein || !carbs || !fats) {
        alert('Please fill in all required fields.');
        return;
    }

    // Update day data (replace current day's data)
    sampleData.calories.day[dayOfWeek] = calories;
    sampleData.protein.day[dayOfWeek] = protein;
    sampleData.carbs.day[dayOfWeek] = carbs;
    sampleData.fats.day[dayOfWeek] = fats;

    // Update month data (replace current day's data)
    sampleData.calories.month[dayOfMonth - 1] = calories;
    sampleData.protein.month[dayOfMonth - 1] = protein;
    sampleData.carbs.month[dayOfMonth - 1] = carbs;
    sampleData.fats.month[dayOfMonth - 1] = fats;

    // Update weight only on Saturdays
    if (dayOfWeek === 6 && weight) {
        sampleData.weight.day[dayOfWeek] = weight;
        sampleData.weight.month[dayOfMonth - 1] = weight;
    }

    // Save to localStorage
    localStorage.setItem('flexoraProgressData', JSON.stringify(sampleData));

    // Update charts
    updateAllCharts();

    // Close modal and show success message
    closeModal();
    alert('Progress saved successfully!');

    // Clear form
    document.getElementById('progress-form').reset();
}

// Clear today's data
function clearTodayData() {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const dayOfMonth = today.getDate();

    // Clear today's data from all metrics
    sampleData.calories.day[dayOfWeek] = undefined;
    sampleData.protein.day[dayOfWeek] = undefined;
    sampleData.carbs.day[dayOfWeek] = undefined;
    sampleData.fats.day[dayOfWeek] = undefined;

    // Clear today's data from month arrays too
    sampleData.calories.month[dayOfMonth - 1] = undefined;
    sampleData.protein.month[dayOfMonth - 1] = undefined;
    sampleData.carbs.month[dayOfMonth - 1] = undefined;
    sampleData.fats.month[dayOfMonth - 1] = undefined;

    // Clear weight if it's Saturday
    if (dayOfWeek === 6) {
        sampleData.weight.day[dayOfWeek] = undefined;
        sampleData.weight.month[dayOfMonth - 1] = undefined;
    }

    // Save to localStorage
    localStorage.setItem('flexoraProgressData', JSON.stringify(sampleData));

    // Update charts
    updateAllCharts();

    alert('Today\'s data has been cleared.');
}

// Clear all monthly data
function clearMonthlyData() {
    // Clear all month arrays
    sampleData.calories.month = [];
    sampleData.protein.month = [];
    sampleData.carbs.month = [];
    sampleData.fats.month = [];
    sampleData.weight.month = [];

    // Save to localStorage
    localStorage.setItem('flexoraProgressData', JSON.stringify(sampleData));

    // Update charts
    updateAllCharts();

    alert('All monthly data has been cleared.');
}

// Apply sort based on date range
function applySort() {
    const fromDate = new Date(document.getElementById('sort-from-date').value);
    const toDate = new Date(document.getElementById('sort-to-date').value);

    // Validate dates
    if (!fromDate || !toDate) {
        alert('Please select both from and to dates.');
        return;
    }

    if (fromDate > toDate) {
        alert('From date cannot be later than to date.');
        return;
    }

    // Filter data based on date range
    const filteredData = filterDataByDateRange(fromDate, toDate);

    // Update charts with filtered data
    updateChartsWithFilteredData(filteredData);

    // Close modal
    closeSortModal();

    alert('Data sorted by selected date range.');
}

// Filter data by date range
function filterDataByDateRange(fromDate, toDate) {
    const filteredData = {
        calories: { day: [], month: [] },
        protein: { day: [], month: [] },
        carbs: { day: [], month: [] },
        fats: { day: [], month: [] },
        weight: { day: [], month: [] }
    };

    // For day data (7 days), we can't really filter by date range as it's fixed to current week
    // So we'll just return the current data
    Object.keys(sampleData).forEach(metric => {
        filteredData[metric].day = [...sampleData[metric].day];
    });

    // For month data, filter by date range
    const fromDay = fromDate.getDate();
    const toDay = toDate.getDate();

    Object.keys(sampleData).forEach(metric => {
        filteredData[metric].month = sampleData[metric].month.slice(fromDay - 1, toDay);
    });

    return filteredData;
}

// Update charts with filtered data
function updateChartsWithFilteredData(filteredData) {
    Object.keys(charts).forEach(canvasId => {
        const dataKey = canvasId.replace('-chart', '');
        const chart = charts[canvasId];
        const currentPeriod = document.querySelector(`#${canvasId}`).closest('.chart-card').querySelector('.toggle-buttons button.active').dataset.period;

        chart.data.datasets[0].data = filteredData[dataKey][currentPeriod];
        chart.update('active');
    });
}

// Quit app and reset all data
function quitApp() {
    // Clear all localStorage data
    localStorage.removeItem('flexoraUserData');
    localStorage.removeItem('flexoraProgressData');

    // Show confirmation message
    alert('All data has been cleared. You are now a new user. Redirecting to onboarding...');

    // Redirect to index.html (onboarding page)
    window.location.href = 'index.html';
}

// Update all charts with new data
function updateAllCharts() {
    Object.keys(charts).forEach(canvasId => {
        const dataKey = canvasId.replace('-chart', '');
        const chart = charts[canvasId];
        const currentPeriod = document.querySelector(`#${canvasId}`).closest('.chart-card').querySelector('.toggle-buttons button.active').dataset.period;

        chart.data.datasets[0].data = sampleData[dataKey][currentPeriod];
        chart.update('active');
    });
}

// Update chart data and type
function updateChart(canvasId, period) {
    const chart = charts[canvasId];
    const dataKey = canvasId.replace('-chart', '');
    const newData = sampleData[dataKey][period];
    const newLabels = generateLabels(period);

    // Change chart type
    const newType = period === 'day' ? 'bar' : 'line';

    // Update chart
    chart.config.type = newType;
    chart.data.labels = newLabels;
    chart.data.datasets[0].data = newData;

    // Update line chart specific options
    if (newType === 'line') {
        chart.data.datasets[0].fill = true;
        chart.data.datasets[0].backgroundColor = 'rgba(255, 216, 77, 0.2)';
        chart.data.datasets[0].tension = 0.4;
    } else {
        chart.data.datasets[0].fill = false;
        chart.data.datasets[0].backgroundColor = '#FFD84D';
        chart.data.datasets[0].tension = 0;
    }

    chart.update('active');
}
