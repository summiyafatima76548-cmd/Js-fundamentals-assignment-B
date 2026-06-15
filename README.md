# B1 - var, let, const, Hoisting and TDZ

## Objective

The objective of this assignment is to understand:

- `var`, `let`, and `const`
- Hoisting behavior
- Temporal Dead Zone (TDZ)
- Redeclaration rules
- `const` object mutation
- Common JavaScript errors and their fixes

---

## Approach

1. Demonstrate how `var` is hoisted.
2. Explain why `let` and `const` cannot be accessed before initialization.
3. Show redeclaration rules for `var`, `let`, and `const`.
4. Demonstrate that `const` objects can have their properties modified.
5. Fix all bugs found in the original code.

---

## Bug 1: Accessing `let` Before Declaration

### Original Bug

```javascript
console.log(b);
let b = 20;
```

### Error

```text
ReferenceError: Cannot access 'b' before initialization
```

### Why It Happens

`let` variables are hoisted but remain inside the **Temporal Dead Zone (TDZ)** until their declaration is reached.

### Fix

```javascript
let b = 20;
console.log(b);
```

### Result

```text
20
```

---

## Bug 2: Accessing `const` Before Declaration

### Original Bug

```javascript
console.log(c);
const c = 30;
```

### Error

```text
ReferenceError: Cannot access 'c' before initialization
```

### Why It Happens

Like `let`, `const` variables also stay inside the TDZ until initialized.

### Fix

```javascript
const c = 30;
console.log(c);
```

### Result

```text
30
```

---

## Bug 3: Redeclaring a `let` Variable

### Original Bug

```javascript
let y = 50;
let y = 60;
```

### Error

```text
SyntaxError: Identifier 'y' has already been declared
```

### Why It Happens

`let` variables cannot be redeclared within the same scope.

### Fix

```javascript
let y = 50;
y = 60;
```

### Result

```text
60
```

---

## Bug 4: Redeclaring a `const` Variable

### Original Bug

```javascript
const z = 77;
const z = 88;
```

### Error

```text
SyntaxError: Identifier 'z' has already been declared
```

### Why It Happens

`const` variables cannot be redeclared in the same scope.

### Fix

```javascript
const z = 77;
```

### Result

```text
77
```

---

## Bug 5: Reassigning a `const` Object

### Original Bug

```javascript
const user = {
    name: "Asad"
};

user = {};
```

### Error

```text
TypeError: Assignment to constant variable
```

### Why It Happens

A `const` variable cannot be reassigned to a new object.

### Fix

```javascript
const user = {
    name: "Asad"
};

user.name = "Ali";
```

### Result

```javascript
{
    name: "Ali"
}
```

---

## Key Concepts

### var

| Feature | Description |
|----------|-------------|
| Scope | Function Scoped |
| Hoisted | Yes |
| Initial Value | undefined |
| Redeclaration | Allowed |

### let

| Feature | Description |
|----------|-------------|
| Scope | Block Scoped |
| Hoisted | Yes |
| TDZ | Yes |
| Redeclaration | Not Allowed |

### const

| Feature | Description |
|----------|-------------|
| Scope | Block Scoped |
| Hoisted | Yes |
| TDZ | Yes |
| Redeclaration | Not Allowed |
| Reassignment | Not Allowed |

---

## Final Program Output

```text
===== PART 1: HOISTING =====

Value of a: undefined
Value of b: 20
Value of c: 30

===== PART 2: REDECLARATION =====

x = 88
y = 50
z = 77

===== PART 3: CONST OBJECT =====

Before Change: { name: 'Asad' }
After Change: { name: 'Ali' }

===== PROGRAM COMPLETED SUCCESSFULLY =====
```

---

## Conclusion

This assignment demonstrates the differences between `var`, `let`, and `const`, explains hoisting and the Temporal Dead Zone (TDZ), and shows how common JavaScript declaration errors can be identified and fixed correctly.

---


# B2 - Functions, typeof, Type Conversion

## Objective

The objective of this assignment is to understand:

- JavaScript Functions
- `typeof` Operator
- Type Detection
- Type Conversion
- Arrays and Null Handling
- Boolean Conversion Rules
- Common JavaScript Type Pitfalls

---

## Approach

1. Accept any value as input.
2. Detect its JavaScript data type using `typeof`.
3. Check whether the value is an array.
4. Check whether the value is `null`.
5. Convert the value to a Number.
6. Convert the value to a Boolean.
7. Convert the value to a String.
8. Return all results inside a single object.

---

## Bug 1: Incorrect Detection of Arrays

### Original Bug

```javascript
typeof [];
```

### Output

```text
"object"
```

### Why It Happens

Arrays are special objects in JavaScript.

Using `typeof` alone cannot distinguish arrays from regular objects.

### Fix

```javascript
Array.isArray(value);
```

### Result

```javascript
Array.isArray([]);
```

```text
true
```

---

## Bug 2: Incorrect Detection of null

### Original Bug

```javascript
typeof null;
```

### Output

```text
"object"
```

### Why It Happens

This is a well-known JavaScript behavior.

Although `null` represents the absence of a value, `typeof null` returns `"object"`.

### Fix

```javascript
value === null;
```

### Result

```javascript
null === null;
```

```text
true
```

---

## Bug 3: Assuming Number Conversion Always Produces a Valid Number

### Example

```javascript
Number("hello");
```

### Output

```text
NaN
```

### Why It Happens

Not every string can be converted into a numeric value.

### Fix

Use `Number()` and understand that invalid conversions return `NaN`.

```javascript
Number(value);
```

### Result

```javascript
Number("hello");
```

```text
NaN
```

---

## Bug 4: Assuming Empty String is Truthy

### Example

```javascript
Boolean("");
```

### Output

```text
false
```

### Why It Happens

An empty string is considered a falsy value in JavaScript.

### Fix

Use `Boolean()` to check actual truthy/falsy behavior.

```javascript
Boolean(value);
```

### Result

```javascript
Boolean("");
```

```text
false
```

---

## Bug 5: Assuming Empty Array is Falsy

### Example

```javascript
Boolean([]);
```

### Output

```text
true
```

### Why It Happens

Arrays are objects and all objects are truthy in JavaScript.

### Fix

Understand that an empty array is still truthy.

```javascript
Boolean([]);
```

### Result

```text
true
```

---

## Function Explanation

### Function Definition

```javascript
function typeAnalyser(value) {
    return {
        input: value,
        typeofResult: typeof value,
        isArray: Array.isArray(value),
        isNull: value === null,
        toNumber: Number(value),
        toBoolean: Boolean(value),
        toString: String(value)
    };
}
```

### What It Does

The function analyzes any input value and returns:

| Property | Purpose |
|-----------|----------|
| input | Original value |
| typeofResult | JavaScript type |
| isArray | Checks if value is an array |
| isNull | Checks if value is null |
| toNumber | Converts value to Number |
| toBoolean | Converts value to Boolean |
| toString | Converts value to String |

---

## Key Concepts

### typeof Operator

| Value | typeof Result |
|---------|--------------|
| 42 | number |
| "hello" | string |
| true | boolean |
| undefined | undefined |
| null | object |
| [] | object |

---

### Boolean Conversion

| Value | Boolean Result |
|---------|---------------|
| true | true |
| false | false |
| 1 | true |
| 0 | false |
| "hello" | true |
| "" | false |
| [] | true |
| {} | true |
| null | false |
| undefined | false |

---

## Test Cases

### Test Case 1

```javascript
typeAnalyser(42);
```

### Output

```javascript
{
  input: 42,
  typeofResult: "number",
  isArray: false,
  isNull: false,
  toNumber: 42,
  toBoolean: true,
  toString: "42"
}
```

---

### Test Case 2

```javascript
typeAnalyser("hello");
```

### Output

```javascript
{
  input: "hello",
  typeofResult: "string",
  isArray: false,
  isNull: false,
  toNumber: NaN,
  toBoolean: true,
  toString: "hello"
}
```

---

### Test Case 3

```javascript
typeAnalyser(null);
```

### Output

```javascript
{
  input: null,
  typeofResult: "object",
  isArray: false,
  isNull: true,
  toNumber: 0,
  toBoolean: false,
  toString: "null"
}
```

---

### Test Case 4

```javascript
typeAnalyser([]);
```

### Output

```javascript
{
  input: [],
  typeofResult: "object",
  isArray: true,
  isNull: false,
  toNumber: 0,
  toBoolean: true,
  toString: ""
}
```

---

### Test Case 5

```javascript
typeAnalyser(undefined);
```

### Output

```javascript
{
  input: undefined,
  typeofResult: "undefined",
  isArray: false,
  isNull: false,
  toNumber: NaN,
  toBoolean: false,
  toString: "undefined"
}
```

---

## Expected Observations

### null

```javascript
typeof null;
```

Output:

```text
object
```

---

### Array

```javascript
typeof [];
```

Output:

```text
object
```

But:

```javascript
Array.isArray([]);
```

Output:

```text
true
```

---

### Number 0

```javascript
Boolean(0);
```

Output:

```text
false
```

---

### Empty String

```javascript
Boolean("");
```

Output:

```text
false
```

---

### Empty Array

```javascript
Boolean([]);
```

Output:

```text
true
```

---

## Conclusion

This assignment demonstrates how JavaScript handles data types, type checking, and type conversion. It also highlights common pitfalls such as `typeof null === "object"` and `typeof [] === "object"`. Using `Array.isArray()` and strict comparison with `null` provides more accurate type detection.

---


# B3 - Discount Calculator

## Objective

The objective of this assignment is to create a JavaScript function that calculates the final product price after applying different discount rules based on:

- User Type
- Product Price
- Membership Status
- Input Validation
- Minimum Price Rule

---

## Approach

1. Accept product price, user type, and membership status as input.
2. Validate the price before processing.
3. Apply discount based on user type.
4. Apply discount based on product price.
5. Apply additional membership discount.
6. Ensure the final price is not less than 1.
7. Round the result to 2 decimal places.
8. Return the final discounted price.

---

## Bug 1: Invalid Price Input

### Original Bug

```javascript
calculateDiscount(-50, "user", false);
```

or

```javascript
calculateDiscount("abc", "user", false);
```

### Error

The function may receive invalid values such as:

- Negative numbers
- Strings
- Non-numeric values

### Fix

```javascript
if (typeof price !== "number" || price <= 0) {
    return "Invalid price";
}
```

### Result

```text
Invalid price
```

---

## Bug 2: Missing User Type Discount

### Problem

Admin users should receive a special discount.

### Fix

```javascript
if (userType === "admin") {
    finalPrice = finalPrice * 0.50;
}
```

### Result

```javascript
calculateDiscount(600, "admin", false);
```

Output:

```text
300
```

---

## Bug 3: Missing Price-Based Discount

### Problem

Customers should receive discounts based on product price.

### Fix

```javascript
else if (price > 1000) {
    finalPrice = finalPrice * 0.80;
}
else if (price > 500) {
    finalPrice = finalPrice * 0.90;
}
```

### Discount Rules

| Price Range | Discount |
|-------------|----------|
| Greater than 1000 | 20% |
| Greater than 500 | 10% |

### Result

```javascript
calculateDiscount(1200, "user", false);
```

Output:

```text
960
```

---

## Bug 4: Missing Membership Discount

### Problem

Members should receive an additional discount.

### Fix

```javascript
if (isMember) {
    finalPrice = finalPrice * 0.95;
}
```

### Result

```javascript
calculateDiscount(1200, "user", true);
```

Output:

```text
912
```

---

## Bug 5: Final Price Below Minimum Limit

### Problem

After multiple discounts, the final price may become too small.

### Fix

```javascript
if (finalPrice < 1) {
    finalPrice = 1;
}
```

### Result

Minimum possible price:

```text
1
```

---

## Bug 6: Decimal Precision Issue

### Problem

JavaScript sometimes returns long decimal numbers.

Example:

```javascript
285.00000000000006
```

### Fix

```javascript
return Number(finalPrice.toFixed(2));
```

### Result

```text
285
```

or

```text
285.50
```

depending on the calculation.

---

## Function Explanation

### Function Definition

```javascript
function calculateDiscount(price, userType, isMember)
```

### Parameters

| Parameter | Type | Description |
|------------|------|-------------|
| price | number | Original product price |
| userType | string | User category (admin/user) |
| isMember | boolean | Membership status |

---

## Discount Rules

### Rule 1: Admin Discount

```javascript
userType === "admin"
```

Discount:

```text
50% Off
```

---

### Rule 2: High Price Discount

```javascript
price > 1000
```

Discount:

```text
20% Off
```

---

### Rule 3: Medium Price Discount

```javascript
price > 500
```

Discount:

```text
10% Off
```

---

### Rule 4: Membership Discount

```javascript
isMember === true
```

Discount:

```text
Additional 5% Off
```

---

## Test Cases

### Test Case 1

```javascript
calculateDiscount(1200, "user", false);
```

### Output

```text
960
```

---

### Test Case 2

```javascript
calculateDiscount(1200, "user", true);
```

### Output

```text
912
```

---

### Test Case 3

```javascript
calculateDiscount(600, "admin", true);
```

### Output

```text
285
```

---

### Test Case 4

```javascript
calculateDiscount(-50, "user", false);
```

### Output

```text
Invalid price
```

---

### Test Case 5

```javascript
calculateDiscount("abc", "user", false);
```

### Output

```text
Invalid price
```

---

## Final Program Output

```text
960
912
285
Invalid price
Invalid price
```

---

## JavaScript Concepts Used

- Functions
- Parameters
- Return Statements
- if / else if Conditions
- Logical Operators
- Arithmetic Operators
- Input Validation
- Guard Clauses
- Number.toFixed()
- Boolean Values

---

## Conclusion

This assignment demonstrates how to create a discount calculator using JavaScript. The function validates user input, applies multiple discount rules, prevents invalid results, handles edge cases, and returns a properly formatted final price.

---


# B4 - Identifying and Fixing Reference Type Bugs

## Objective

The objective of this assignment is to understand:

- Shallow Copy
- Deep Copy
- Object References
- Array References
- Object Mutation
- Immutable Programming
- Preventing Side Effects

---

## Approach

1. Identify bugs caused by shared references.
2. Understand the difference between shallow copy and deep copy.
3. Prevent accidental modification of original data.
4. Use `structuredClone()` for deep copying.
5. Return new objects instead of modifying existing ones.
6. Verify that original objects remain unchanged.

---

## Bug 1: Shallow Copy Issue

### Original Bug

```javascript
const cart2 = {
    ...cart1
};

cart2.items.push("Node Book");
```

### Problem

The spread operator (`...`) creates only a shallow copy.

The nested array `items` remains shared between both objects.

### Why It Happens

```javascript
cart1.items === cart2.items
```

Output:

```text
true
```

Both objects point to the same array in memory.

### Result

Changing `cart2.items` also changes `cart1.items`.

---

### Fix

```javascript
const cart2 = structuredClone(cart1);
```

### Why It Works

`structuredClone()` creates a complete deep copy.

Nested arrays and objects receive their own memory references.

### Result

```javascript
cart2.items.push("Node Book");
```

Output:

```text
Cart 1: [ 'JS Book', 'React Book' ]
Cart 2: [ 'JS Book', 'React Book', 'Node Book' ]
```

---

## Bug 2: Function Mutating Original Object

### Original Bug

```javascript
function applyTax(order) {
    order.total = order.total * 1.17;
    return order;
}
```

### Problem

The function directly modifies the original object.

### Why It Happens

Objects are passed by reference.

Both variables point to the same object in memory.

### Result

```javascript
applyTax(myOrder);
```

would also change:

```javascript
myOrder.total
```

which is not desired.

---

### Fix

```javascript
const updatedOrder = {
    ...order,
    total: order.total * 1.17
};
```

### Why It Works

A new object is created instead of modifying the original one.

### Result

Output:

```text
Original Order: 100
Updated Order: 117
```

---

## Bug 3: Nested Config Reset Not Working

### Original Bug

```javascript
const newConfig = {
    ...config
};

newConfig.theme.mode = "light";
```

### Problem

The nested object `theme` remains shared.

### Why It Happens

The spread operator copies only the first level.

Nested objects still share references.

### Result

Changing:

```javascript
newConfig.theme.mode
```

also changes:

```javascript
config.theme.mode
```

---

### Fix

```javascript
const newConfig = structuredClone(config);
```

### Why It Works

Deep cloning creates completely independent nested objects.

### Result

Output:

```text
Original: dark
Updated: light

Original Font: 20
Updated Font: 14
```

---

## Key Concepts

### Shallow Copy

A shallow copy duplicates only the first level of an object.

Example:

```javascript
const copy = {
    ...original
};
```

Nested objects and arrays remain shared.

---

### Deep Copy

A deep copy duplicates all nested objects and arrays.

Example:

```javascript
const copy = structuredClone(original);
```

All references become independent.

---

### Object References

Objects are stored by reference in JavaScript.

Example:

```javascript
const user1 = {
    name: "Ali"
};

const user2 = user1;
```

Both variables point to the same object.

---

### Immutable Programming

Instead of modifying existing data:

```javascript
user.name = "Ahmed";
```

Create a new object:

```javascript
const updatedUser = {
    ...user,
    name: "Ahmed"
};
```

This reduces bugs and side effects.

---

## Test Results

### Test Case 1 - Shallow Copy Fix

Output:

```text
Cart 1: [ 'JS Book', 'React Book' ]
Cart 2: [ 'JS Book', 'React Book', 'Node Book' ]
```

---

### Test Case 2 - Object Mutation Fix

Output:

```text
Original Order: 100
Updated Order: 117
```

---

### Test Case 3 - Nested Object Fix

Output:

```text
Original: dark
Updated: light

Original Font: 20
Updated Font: 14
```

---

## JavaScript Concepts Used

- Objects
- Arrays
- Functions
- Object References
- Array References
- Shallow Copy
- Deep Copy
- Spread Operator (`...`)
- structuredClone()
- Object Mutation
- Immutable Updates

---

## Conclusion

This assignment demonstrates common reference-related bugs in JavaScript. It shows how shallow copies can unintentionally share nested data and how deep cloning with `structuredClone()` prevents unwanted mutations. By creating new objects instead of modifying existing ones, code becomes safer, more predictable, and easier to maintain.

---


# B5 - Pure Function Library

## Objective

The objective of this assignment is to understand:

- Pure Functions
- Immutability
- Array Operations
- Object Updates
- String Manipulation
- Functional Programming Principles
- Avoiding Side Effects

---

## Approach

1. Create functions that do not modify original data.
2. Always return new arrays, objects, or strings.
3. Use the spread operator (`...`) for immutable updates.
4. Demonstrate pure function behavior using test cases.
5. Verify that original values remain unchanged.

---

## What is a Pure Function?

A Pure Function is a function that:

- Always returns the same output for the same input.
- Does not modify external data.
- Does not create side effects.
- Does not change its arguments.

### Example

```javascript
function add(a, b) {
    return a + b;
}
```

This function is pure because it depends only on its inputs.

---

## Bug 1: Modifying Original Cart Array

### Original Bug

```javascript
cart.push(item);
return cart;
```

### Problem

The original array is modified.

### Why It Is Wrong

Pure functions should not mutate input data.

### Fix

```javascript
return [...cart, item];
```

### Why It Works

A new array is created and returned.

### Result

```text
New Cart: ["milk","eggs","bread","juice"]
Original Cart: ["milk","eggs","bread"]
```

---

## Bug 2: Modifying Original User Object

### Original Bug

```javascript
user.age = newAge;
return user;
```

### Problem

The original object gets modified.

### Why It Is Wrong

Changes outside the function create side effects.

### Fix

```javascript
return {
    ...user,
    age: newAge
};
```

### Why It Works

A new object is returned while keeping the original unchanged.

### Result

```text
Updated User: { name: "Ali", age: 26 }
Original User: { name: "Ali", age: 25 }
```

---

## Bug 3: Directly Updating Score Object

### Original Bug

```javascript
scores[playerName]++;
return scores;
```

### Problem

The original scores object is modified.

### Why It Is Wrong

Pure functions should never mutate input objects.

### Fix

```javascript
return {
    ...scores,
    [playerName]: scores[playerName] + 1
};
```

### Why It Works

A new object is returned with the updated score.

### Result

```text
Updated Scores: { Ali: 6, Sara: 3 }
Original Scores: { Ali: 5, Sara: 3 }
```

---

## Bug 4: Mutating String Data

### Problem

Strings are immutable in JavaScript.

A string cannot be changed directly.

### Fix

Create a new reversed string.

```javascript
return str.split("").reverse().join("");
```

### Why It Works

The function creates and returns a new string.

### Result

```text
Reversed: olleh
Original: hello
```

---

## Bug 5: Removing Item from Original Array

### Original Bug

```javascript
arr.splice(index, 1);
return arr;
```

### Problem

`splice()` changes the original array.

### Why It Is Wrong

Pure functions should not mutate input arrays.

### Fix

```javascript
return arr.filter((_, i) => i !== index);
```

### Why It Works

`filter()` returns a new array.

### Result

```text
Updated Array: [1, 3, 4]
Original Array: [1, 2, 3, 4]
```

---

## Function 1: addToCart()

### Purpose

Adds a new item to a cart without modifying the original cart.

### Function

```javascript
function addToCart(cart, item) {
    return [...cart, item];
}
```

### Output

```text
New Cart: ["milk","eggs","bread","juice"]
Original Cart: ["milk","eggs","bread"]
```

---

## Function 2: updateUserAge()

### Purpose

Updates user age without modifying the original user object.

### Function

```javascript
function updateUserAge(user, newAge) {
    return {
        ...user,
        age: newAge
    };
}
```

### Output

```text
Updated User: { name:"Ali", age:26 }
Original User: { name:"Ali", age:25 }
```

---

## Function 3: incrementScore()

### Purpose

Increases a player's score without changing the original object.

### Function

```javascript
function incrementScore(scores, playerName) {
    return {
        ...scores,
        [playerName]: scores[playerName] + 1
    };
}
```

### Output

```text
Updated Scores: { Ali:6, Sara:3 }
Original Scores: { Ali:5, Sara:3 }
```

---

## Function 4: reverseString()

### Purpose

Returns a new reversed string.

### Function

```javascript
function reverseString(str) {
    return str.split("").reverse().join("");
}
```

### Output

```text
Reversed: olleh
Original: hello
```

---

## Function 5: removeItem()

### Purpose

Removes an item from an array without modifying the original array.

### Function

```javascript
function removeItem(arr, index) {
    return arr.filter((_, i) => i !== index);
}
```

### Output

```text
Updated Array: [1, 3, 4]
Original Array: [1, 2, 3, 4]
```

---

## Key Concepts

### Immutability

Immutability means data is never changed after creation.

Instead of modifying data:

```javascript
user.age = 26;
```

Create a new object:

```javascript
{
    ...user,
    age: 26
}
```

---

### Pure Function Rules

| Rule | Description |
|--------|------------|
| Same Input | Same Output |
| No Side Effects | Does not affect external data |
| No Mutation | Does not modify arguments |
| Predictable | Easy to test |

---

## Test Results

### Test Case 1

```text
New Cart: [ 'milk', 'eggs', 'bread', 'juice' ]
Original Cart: [ 'milk', 'eggs', 'bread' ]
```

---

### Test Case 2

```text
Updated User: { name: 'Ali', age: 26 }
Original User: { name: 'Ali', age: 25 }
```

---

### Test Case 3

```text
Updated Scores: { Ali: 6, Sara: 3 }
Original Scores: { Ali: 5, Sara: 3 }
```

---

### Test Case 4

```text
Reversed: olleh
Original: hello
```

---

### Test Case 5

```text
Updated Array: [ 1, 3, 4 ]
Original Array: [ 1, 2, 3, 4 ]
```

---

## JavaScript Concepts Used

- Functions
- Pure Functions
- Arrays
- Objects
- Strings
- Spread Operator (`...`)
- filter()
- split()
- reverse()
- join()
- Immutability
- Functional Programming

---

## Conclusion

This assignment demonstrates how pure functions work in JavaScript. Each function returns a new value instead of modifying existing data. By following immutability principles, the code becomes safer, easier to debug, more predictable, and simpler to maintain.

---

