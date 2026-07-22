// Function to calculate age from DOB
const form = document.getElementById("userForm");
function calculateAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
            today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
}

// Function to calculate age in months
function ageInMonths(age) {
    return age * 12;
}

// Function to display user information
const greeting = document.getElementById("greeting");
const welcomeMessage = document.getElementById("welcomeMessage");
function displayUser(name, age) {
    greeting.innerHTML = (`👋 Hello, ${name}!`);
     welcomeMessage.innerHTML = (`Welcome back! We're happy to see you.`);

     const ageResult = document.getElementById("ageResult");
    ageResult.innerHTML = (`
    <i class="fa-solid fa-cake-candles text-pink-700"></i>
    You are ${age} years old.
    `);

    const monthResult = document.getElementById("monthResult");
    monthResult.innerHTML = (`
    <i class="fa-solid fa-user text-sky-600"></i>
    Your age in months is ${ageInMonths(age)} months.
    `);

    const adultResult = document.getElementById("adultResult");
    if (age >= 18) {
        adultResult.innerHTML = ("✅ You can access adult content.");
    } else {
        adultResult.innerHTML = ("❌ You are too young for adult content.");
    }
}

// Form submit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;

    const age = calculateAge(dob);

    // Save to localStorage
    localStorage.setItem("userName", name);
    localStorage.setItem("userDOB", dob);

    displayUser(name, age);

    alert("✅ Your information has been saved successfully!");
});

// Load saved data
const savedName = localStorage.getItem("userName");
const savedDOB = localStorage.getItem("userDOB");

if (savedName && savedDOB) {
    const age = calculateAge(savedDOB);
    displayUser(savedName, age);
}

// Daily Motivation Quotes
const quotesDiv = document.getElementById("quotes");
for (let i = 0; i < 5; i++) {
    quotesDiv.innerHTML += `
        <p class="ml-20 mt-4 text-lg text-blue-900">
            ⭐ Believe in yourself and never give up!
        </p>
    `;
}