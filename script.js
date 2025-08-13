// DOM Elements
const ageForm = document.getElementById('ageForm');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const resultContainer = document.getElementById('result');
const errorContainer = document.getElementById('error');
const yearsDisplay = document.getElementById('years');
const monthsDisplay = document.getElementById('months');
const daysDisplay = document.getElementById('days');

// Event Listeners
ageForm.addEventListener('submit', handleFormSubmit);

// Input validation for real-time feedback
dayInput.addEventListener('input', validateDay);
monthInput.addEventListener('input', validateMonth);
yearInput.addEventListener('input', validateYear);

function handleFormSubmit(e) {
    e.preventDefault();
    
    // Hide previous results and errors
    hideResults();
    hideError();
    
    // Get input values
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);
    
    // Validate inputs
    if (!validateDate(day, month, year)) {
        return;
    }
    
    // Calculate age
    const age = calculateAge(day, month, year);
    
    // Display results
    displayResults(age);
}

function validateDate(day, month, year) {
    // Check if all fields are filled
    if (!day || !month || !year) {
        showError('Please fill in all fields');
        return false;
    }
    
    // Check if year is reasonable
    if (year < 1900 || year > new Date().getFullYear()) {
        showError('Please enter a valid year between 1900 and current year');
        return false;
    }
    
    // Check if month is valid
    if (month < 1 || month > 12) {
        showError('Please enter a valid month (1-12)');
        return false;
    }
    
    // Check if day is valid for the given month
    const daysInMonth = getDaysInMonth(month, year);
    if (day < 1 || day > daysInMonth) {
        showError(`Please enter a valid day (1-${daysInMonth}) for the selected month`);
        return false;
    }
    
    // Check if date is in the future
    const inputDate = new Date(year, month - 1, day);
    const currentDate = new Date();
    
    if (inputDate > currentDate) {
        showError('Date of birth cannot be in the future');
        return false;
    }
    
    return true;
}

function getDaysInMonth(month, year) {
    return new Date(year, month, 0).getDate();
}

function calculateAge(day, month, year) {
    const birthDate = new Date(year, month - 1, day);
    const currentDate = new Date();
    
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();
    
    // Adjust for negative months or days
    if (days < 0) {
        months--;
        const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += lastMonth.getDate();
    }
    
    if (months < 0) {
        years--;
        months += 12;
    }
    
    return { years, months, days };
}

function displayResults(age) {
    yearsDisplay.textContent = age.years;
    monthsDisplay.textContent = age.months;
    daysDisplay.textContent = age.days;
    
    resultContainer.style.display = 'block';
    
    // Add animation effect
    resultContainer.style.opacity = '0';
    resultContainer.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        resultContainer.style.transition = 'all 0.5s ease';
        resultContainer.style.opacity = '1';
        resultContainer.style.transform = 'translateY(0)';
    }, 100);
}

function showError(message) {
    errorContainer.textContent = message;
    errorContainer.style.display = 'block';
}

function hideError() {
    errorContainer.style.display = 'none';
}

function hideResults() {
    resultContainer.style.display = 'none';
}

// Real-time validation functions
function validateDay() {
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);
    
    if (day && month && year) {
        const daysInMonth = getDaysInMonth(month, year);
        if (day > daysInMonth) {
            dayInput.style.borderColor = '#ff6b6b';
        } else {
            dayInput.style.borderColor = '#e1e5e9';
        }
    }
}

function validateMonth() {
    const month = parseInt(monthInput.value);
    if (month && (month < 1 || month > 12)) {
        monthInput.style.borderColor = '#ff6b6b';
    } else {
        monthInput.style.borderColor = '#e1e5e9';
    }
    validateDay(); // Re-validate day when month changes
}

function validateYear() {
    const year = parseInt(yearInput.value);
    const currentYear = new Date().getFullYear();
    
    if (year && (year < 1900 || year > currentYear)) {
        yearInput.style.borderColor = '#ff6b6b';
    } else {
        yearInput.style.borderColor = '#e1e5e9';
    }
    validateDay(); // Re-validate day when year changes (for leap years)
}

// Add some helpful features
function addHelpfulFeatures() {
    // Auto-focus first input
    dayInput.focus();
    
    // Add keyboard navigation
    dayInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') monthInput.focus();
    });
    
    monthInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') yearInput.focus();
    });
    
    yearInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            ageForm.dispatchEvent(new Event('submit'));
        }
    });
    
    // Add today's date as placeholder example
    const today = new Date();
    dayInput.placeholder = `DD (e.g., ${today.getDate()})`;
    monthInput.placeholder = `MM (e.g., ${today.getMonth() + 1})`;
    yearInput.placeholder = `YYYY (e.g., ${today.getFullYear() - 25})`;
}

// Initialize helpful features when DOM is loaded
document.addEventListener('DOMContentLoaded', addHelpfulFeatures);
