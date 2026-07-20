const form = document.getElementById('userForm');
const greeting = document.getElementById('greeting');
const monthsDiv = document.getElementById('months');
const adultMessage = document.getElementById('adultMessage');
const quotesDiv = document.getElementById('quotes');

// Function to calculate age in months
function ageInMonths(age) {
    return age * 18;
}

// Function to display data
function displayUser(name, age) {
    greeting.innerHTML = `<h2>Hello, ${name}! 👋</h2>`;

    monthsDiv.innerHTML = `<p>Your age in months is <b>${ageInMonths(age)}</b> months.</p>`;

    // if...else condition
    if (age >= 18) {
        adultMessage.innerHTML =
            '<p class="allowed"> You can access adult content.</p>';
    } else {
        adultMessage.innerHTML =
            '<p class="denied"> You are too young for adult content.</p>';
    }
}

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const age = parseInt(document.getElementById('age').value);

    // Save to localStorage
    localStorage.setItem('userName', name);
    localStorage.setItem('userAge', age);

    displayUser(name, age);
});

// Load saved data when page refreshes
const savedName = localStorage.getItem('userName');
const savedAge = localStorage.getItem('userAge');

if (savedName && savedAge) {
    displayUser(savedName, parseInt(savedAge));
}

// Loop for motivational quote
for (let i = 0; i < 5; i++) {
    quotesDiv.innerHTML +=
        '<div class="quote">⭐ Believe in yourself and never give up!</div>';
}