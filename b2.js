/*
==================================================
Assignment: B2
Topic: Functions, typeof, Type Conversion
==================================================

Approach:
1. Accept any value.
2. Detect actual JavaScript type.
3. Check whether value is an array.
4. Check whether value is null.
5. Convert value to Number.
6. Convert value to Boolean.
7. Convert value to String.
8. Return complete analysis object.

==================================================
*/

function typeAnalyser(value) {

    return {
        input: value,

        // Original JavaScript type
        typeofResult: typeof value,

        // Check if value is an array
        isArray: Array.isArray(value),

        // Check if value is null
        isNull: value === null,

        // Type conversions
        toNumber: Number(value),
        toBoolean: Boolean(value),
        toString: String(value)
    };
}


// =================================================
// TEST CASES
// =================================================

console.log("===== TEST CASE 1 =====");
console.log(typeAnalyser(42));

console.log("\n===== TEST CASE 2 =====");
console.log(typeAnalyser("hello"));

console.log("\n===== TEST CASE 3 =====");
console.log(typeAnalyser(null));

console.log("\n===== TEST CASE 4 =====");
console.log(typeAnalyser([]));

console.log("\n===== TEST CASE 5 =====");
console.log(typeAnalyser(undefined));

console.log("\n===== TEST CASE 6 =====");
console.log(typeAnalyser(true));

console.log("\n===== TEST CASE 7 =====");
console.log(typeAnalyser(0));

console.log("\n===== TEST CASE 8 =====");
console.log(typeAnalyser(""));


/*
Expected Observations:

null:
typeof returns "object"

[]:
typeof returns "object"
Array.isArray() returns true

0:
Boolean(0) returns false

"":
Boolean("") returns false

[]:
Boolean([]) returns true
because arrays are truthy in JavaScript.
*/