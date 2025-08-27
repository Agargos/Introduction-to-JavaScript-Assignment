
// Part 1: Variables, Data Types, Conditionals

let userAge = 20; // Example variable
if (userAge >= 18) {
  document.getElementById("age-check").textContent =
    `✅ You are ${userAge} years old. You are an adult.`;
} else {
  document.getElementById("age-check").textContent =
    `❌ You are ${userAge} years old. You are a minor.`;
}

// Part 2: Functions


// Function to calculate total
function calculateTotal(a, b) {
  let total = a + b;
  document.getElementById("total-output").textContent =
    `The total is: ${total}`;
  return total;
}

// Function to toggle text visibility
function toggleMessage() {
  let textElement = document.getElementById("toggle-text");
  if (textElement.style.display === "none") {
    textElement.style.display = "block";
  } else {
    textElement.style.display = "none";
  }
}


// Part 3: Loops


// Countdown using for loop
let countdownList = document.getElementById("countdown-list");
for (let i = 5; i >= 1; i--) {
  let li = document.createElement("li");
  li.textContent = i;
  countdownList.appendChild(li);
}

// Array iteration using forEach loop
let fruits = ["🍎 Apple", "🍌 Banana", "🍊 Orange"];
let fruitsList = document.getElementById("fruits-list");
fruits.forEach(function (fruit) {
  let li = document.createElement("li");
  li.textContent = fruit;
  fruitsList.appendChild(li);
});


// Part 4: DOM Manipulation


// Change background color on button click
document.getElementById("change-color-btn").addEventListener("click", function () {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "lightyellow" ? "white" : "lightyellow";
});

// Add new item dynamically
document.getElementById("add-item-btn").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "New Dynamic Item";
  document.getElementById("dynamic-list").appendChild(newItem);
});
