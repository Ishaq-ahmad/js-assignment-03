
// ========================================
// STEP 2: ARITHMETIC OPERATORS
// ========================================

console.log("===== ARITHMETIC OPERATORS =====");

let a = 10;
let b = 3;

// Addition (+)
console.log("Addition:", a + b);

// Subtraction (-)
console.log("Subtraction:", a - b);

// Multiplication (*)
console.log("Multiplication:", a * b);

// Division (/)
console.log("Division:", a / b);

// Modulus (%)
console.log("Modulus:", a % b);


// ========================================
// STEP 3: ASSIGNMENT OPERATORS
// ========================================

console.log("===== ASSIGNMENT OPERATORS =====");

let number = 10;

// Assignment (=)
number = 10;
console.log("Assignment (=):", number);

// Addition assignment (+=)
number += 5;
console.log("Addition assignment (+=):", number);

// Subtraction assignment (-=)
number -= 3;
console.log("Subtraction assignment (-=):", number);

// Multiplication assignment (*=)
number *= 2;
console.log("Multiplication assignment (*=):", number);

// Division assignment (/=)
number /= 4;
console.log("Division assignment (/=):", number);


// ========================================
// STEP 4: COMPARISON OPERATORS
// ========================================

console.log("===== COMPARISON OPERATORS =====");

let x = 10;
let y = 5;

// Equal to (==)
console.log("Equal to:", x == y);

// Strict equal to (===)
console.log("Strict equal to:", x === y);

// Not equal (!=)
console.log("Not equal:", x != y);

// Greater than (>)
console.log("Greater than:", x > y);

// Less than (<)
console.log("Less than:", x < y);

// Greater than or equal to (>=)
console.log("Greater than or equal:", x >= y);

// Less than or equal to (<=)
console.log("Less than or equal:", x <= y);


// ========================================
// STEP 5: EXPRESSIONS
// ========================================

console.log("===== EXPRESSIONS =====");

// Expression 1: Total price

let price = 500;
let quantity = 4;

let totalPrice = price * quantity;

console.log("Total Price:", totalPrice);


// Expression 2: Final marks

let marks1 = 80;
let marks2 = 75;
let marks3 = 90;

let finalScore = marks1 + marks2 + marks3;

console.log("Final Score:", finalScore);


// Expression 3: Average marks

let average = finalScore / 3;

console.log("Average Marks:", average);


// ========================================
// STEP 6: PRACTICE TASK
// ========================================

console.log("===== STRING AND NUMBER COMPARISON =====");

let num = 10;
let str = "10";

// Loose equality (==)
console.log("Using ==:", str == num);

// Strict equality (===)
console.log("Using ===:", str === num);


// Understanding:
// == compares values after type conversion when necessary.
// === compares both value and data type without type conversion.

// Therefore:
// "10" == 10   gives true
// "10" === 10  gives false
