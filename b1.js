/*
==================================================
Assignment: B1
Topic: var, let, const, Hoisting and TDZ
==================================================

Approach:
1. Demonstrate var hoisting.
2. Explain why let and const cause errors before initialization.
3. Show redeclaration rules.
4. Show const object mutation behavior.
5. Fix all bugs from the given code.

==================================================
*/

// =================================================
// PART 1 - Hoisting
// =================================================

console.log("===== PART 1: HOISTING =====");

// var is hoisted and initialized with undefined
var a;
console.log("Value of a:", a);

a = 10;

// let and const must be declared before use
let b = 20;
const c = 30;

console.log("Value of b:", b);
console.log("Value of c:", c);


// =================================================
// PART 2 - Redeclaration Rules
// =================================================

console.log("\n===== PART 2: REDECLARATION =====");

// var can be redeclared
var x = 99;
var x = 88;

console.log("x =", x);

// let cannot be redeclared in same scope
let y = 50;
console.log("y =", y);

// const cannot be redeclared in same scope
const z = 77;
console.log("z =", z);


// =================================================
// PART 3 - const Object Behavior
// =================================================

console.log("\n===== PART 3: CONST OBJECT =====");

// const object
const user = {
    name: "Asad"
};

console.log("Before Change:", user);

// Property update is allowed
user.name = "Ali";

console.log("After Change:", user);

/*
Not Allowed:

user = {};

Reason:
A const variable cannot be reassigned.
It would produce a TypeError.
*/


// =================================================
// FINAL OUTPUT
// =================================================

console.log("\n===== PROGRAM COMPLETED SUCCESSFULLY =====");