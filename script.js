//           ############## STEP 1#######

// Calling functions before declaration

let result1 = add(20, 10);
let result2 = subtract(20, 10);
let result3 = multiply(20, 10);
let result4 = divide(20, 10);

// Display results
console.log("Addition:", result1);
console.log("Subtraction:", result2);
console.log("Multiplication:", result3);
console.log("Division:", result4);

// Function declarations
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}


                   //  ############## Step 2###########

// Calling before initialization
console.log(add(20, 10));

const add = function(a, b) {
    return a + b;
};
//error - ReferenceError: Cannot access 'add' before initialization

//  Calling after initialization
const add = function(a, b) {
    return a + b;
};

const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

const divide = function(a, b) {
    return a / b;
};

console.log("Addition:", add(20, 10));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));

//  ####### step 3 ############

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

// Declare variables
var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

// Print results
console.log("Result 1:", result1);
console.log("Result 2:", result2);
console.log("Result 3:", result3);

//  ########## Step 4 ############

// (A) - var
console.log(x);
var x = 100; // output - undefined
//(B)- let
console.log(y);
let y = 200;  // output- ReferenceError: Cannot access 'y' before initialization
// (C)- const
console.log(z);
const z = 300;  // output- ReferenceError: Cannot access 'z' before initialization

//  ################ step 5 #####################
// Calculator name
const calculatorName = "Smart Calculator";

// Input numbers
let firstNumber = 20;
let secondNumber = 10;

// Calling addition before function declaration
var additionResult = add(firstNumber, secondNumber);

// Function Expressions
const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

const divide = function(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};

// Store other results
let subtractionResult = subtract(firstNumber, secondNumber);
let multiplicationResult = multiply(firstNumber, secondNumber);
let divisionResult = divide(firstNumber, secondNumber);

// Display results
console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);

console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Function Declaration
function add(a, b) {
    return a + b;
}

// ################# step 6 #################
/*
1. What is the difference between Function Declaration and Function Expression?

Answer- Function Declaration defines a function directly using the function keyword. Function Expression stores a function inside a variable.

2. Why can a Function Declaration be called before its definition?

Answer- Because function declarations are fully hoisted in JavaScript.

3. Are Function Expressions hoisted?

Answer- The variable declaration is hoisted, but the function expression is not initialized before its actual execution.

4. How does hoisting differ for var, let and const?
Answer-
- var is hoisted and initialized with undefined.
- let and const are hoisted but remain in the TDZ until initialization.
5. What is the Temporal Dead Zone?

Answer- TDZ is the time when a variable declared with let or const cannot be accessed before initialization.

6. Why does var return undefined but let and const throw an error?

Answer- Because var is initialized with undefined during hoisting, whereas let and const remain uninitialized in the TDZ.

7. What is the difference between ReferenceError and TypeError?
Answer- 
- ReferenceError: Occurs when we access a variable that is not available or is accessed before initialization.
- TypeError: Occurs when we perform an operation that is not allowed, such as reassigning a const variable.

*/
