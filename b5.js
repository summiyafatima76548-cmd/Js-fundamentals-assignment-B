/*
========================================
B5 - Pure Function Library
========================================
Each function:
1. Never modifies its input
2. Returns a new value
3. Demonstrates immutability
*/


// ========================================
// 1. addToCart(cart, item)
// Returns a NEW array with item added
// Original cart remains unchanged
// ========================================

function addToCart(cart, item) {
    return [...cart, item];
}

// Test Call
const cart = ["milk", "eggs", "bread"];
const newCart = addToCart(cart, "juice");

console.log("New Cart:", newCart);
console.log("Original Cart:", cart);

// Expected Output:
// New Cart: ["milk","eggs","bread","juice"]
// Original Cart: ["milk","eggs","bread"]



// ========================================
// 2. updateUserAge(user, newAge)
// Returns a NEW object with updated age
// Original user object remains unchanged
// ========================================

function updateUserAge(user, newAge) {
    return {
        ...user,
        age: newAge
    };
}

// Test Call
const user = {
    name: "Ali",
    age: 25
};

const updatedUser = updateUserAge(user, 26);

console.log("Updated User:", updatedUser);
console.log("Original User:", user);

// Expected Output:
// Updated User: {name:"Ali", age:26}
// Original User: {name:"Ali", age:25}



// ========================================
// 3. incrementScore(scores, playerName)
// Returns a NEW object with score +1
// Original scores object remains unchanged
// ========================================

function incrementScore(scores, playerName) {
    return {
        ...scores,
        [playerName]: scores[playerName] + 1
    };
}

// Test Call
const scores = {
    Ali: 5,
    Sara: 3
};

const newScores = incrementScore(scores, "Ali");

console.log("Updated Scores:", newScores);
console.log("Original Scores:", scores);

// Expected Output:
// Updated Scores: {Ali:6, Sara:3}
// Original Scores: {Ali:5, Sara:3}



// ========================================
// 4. reverseString(str)
// Strings are immutable in JavaScript
// Returns a NEW reversed string
// ========================================

function reverseString(str) {
    return str.split("").reverse().join("");
}

// Test Call
const text = "hello";
const reversedText = reverseString(text);

console.log("Reversed:", reversedText);
console.log("Original:", text);

// Expected Output:
// Reversed: "olleh"
// Original: "hello"



// ========================================
// 5. removeItem(arr, index)
// Returns a NEW array without the item
// Original array remains unchanged
// ========================================

function removeItem(arr, index) {
    return arr.filter((_, i) => i !== index);
}

// Test Call
const numbers = [1, 2, 3, 4];
const updatedNumbers = removeItem(numbers, 1);

console.log("Updated Array:", updatedNumbers);
console.log("Original Array:", numbers);

// Expected Output:
// Updated Array: [1,3,4]
// Original Array: [1,2,3,4]