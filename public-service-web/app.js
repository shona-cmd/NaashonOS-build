// Public Service Registration Web App
// JavaScript logic for navigation, forms, and progress simulation

// Global state
let currentScreen = 'welcome';
let userData = {};
let progressInterval;

// Screen navigation
function navigateTo(screenId) {
    // Hide current screen
    document.getElementById(currentScreen + '-screen').classList.remove('active');

    // Show new screen
    document.getElementById(screenId + '-screen').classList.add('active');

    // Update current screen
    currentScreen = screenId;

    // Special handling for progress screen
    if (screenId === 'progress') {
        startProgress();
    }
}

// Form handlers
function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Basic validation
    if (username && password) {
        userData.username = username;
        userData.password = password;

        // Store in localStorage for demo purposes
        localStorage.setItem('userData', JSON.stringify(userData));

        navigateTo('formdata');
    }
}

function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const nik = document.getElementById('nik').value;
    const phone = document.getElementById('phone').value;

    // NIK validation (16 digits)
    if (nik.length !== 16 || !/^\d+$/.test(nik)) {
        alert('NIK must be exactly 16 digits');
        return;
    }

    userData.name = name;
    userData.nik = nik;
    userData.phone = phone;

    // Update localStorage
    localStorage.setItem('userData', JSON.stringify(userData));

    navigateTo('pincreate');
}

function handlePinCreate(event) {
    event.preventDefault();

    const pin = document.getElementById('pin').value;
    const confirmPin = document.getElementById('confirm-pin').value;

    // PIN validation
    if (pin.length !== 6 || !/^\d+$/.test(pin)) {
        alert('PIN must be exactly 6 digits');
        return;
    }

    if (pin !== confirmPin) {
        alert('PINs do not match');
        return;
    }

    userData.pin = pin;

    // Update localStorage
    localStorage.setItem('userData', JSON.stringify(userData));

    navigateTo('progress');
}

// Progress simulation (120 minutes = 7200 seconds)
function startProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const statusText = document.querySelector('.status-text');

    let progress = 0;
    const totalTime = 7200; // 120 minutes in seconds
    const updateInterval = 100; // Update every 100ms
    const totalSteps = totalTime * 1000 / updateInterval; // Total steps needed
    const progressPerStep = 100 / totalSteps; // Progress increment per step

    let step = 0;

    progressInterval = setInterval(() => {
        step++;
        progress = Math.min(step * progressPerStep, 100);

        // Update progress bar
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '%';

        // Update status text based on progress
        if (progress < 25) {
            statusText.textContent = 'Validating your information...';
        } else if (progress < 50) {
            statusText.textContent = 'Processing registration data...';
        } else if (progress < 75) {
            statusText.textContent = 'Connecting to public service database...';
        } else if (progress < 95) {
            statusText.textContent = 'Finalizing registration...';
        } else {
            statusText.textContent = 'Registration completed successfully!';
        }

        // Complete progress
        if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                navigateTo('success');
            }, 1000);
        }
    }, updateInterval);
}

// Initialize app
function initApp() {
    // Load existing data if available
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        userData = JSON.parse(savedData);
    }

    // Show welcome screen
    navigateTo('welcome');
}

// Event listeners
document.addEventListener('DOMContentLoaded', initApp);

// Handle browser back button
window.addEventListener('popstate', function(event) {
    // For simplicity, prevent back navigation in the app
    history.pushState(null, null, window.location.pathname);
});

// Prevent accidental back navigation
history.pushState(null, null, window.location.pathname);
