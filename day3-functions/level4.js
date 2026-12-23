// 31. Write the same greeting function using a function declaration and a function expression.
console.log("31. Write the same greeting function using a function declaration and a function expression.");
function greet(){
    console.log('Hello Function declaration');
}

greet(); 

let greet2 = function (){
    console.log('Hello function expression');
}

greet2();

// 32. Convert a normal function into an arrow function.
console.log("32. Convert a normal function into an arrow function.");
let add = (a,b) => {
    return (a + b);
}

let r2 = add(10,20); 
console.log(r2); // 30

// 33. Create an arrow function that accepts two numbers and returns their product.
console.log("33. Create an arrow function that accepts two numbers and returns their product.");
let product = (a,b) => (a*b); 
console.log(product(10,20)); // 200

// 34. Create a function with a default parameter for a customer's name.
console.log("34. Create a function with a default parameter for a customer's name.");
function name(n = "Ayyappa"){
    console.log(`Hello, ${n}`)
}

name(); 

// 35. Create a function that accepts a price and discount percentage and returns the final price.
console.log("35. Create a function that accepts a price and discount percentage and returns the final price.");
function final(price, dis){
    let discountAmt = price * (dis/100);
    let finalPrice = price - discountAmt; 
    return finalPrice;
}
let r5 = final(1000,10);
console.log(r5); // 900

// 36. Create a function that accepts a number and returns its square using an arrow function.
console.log("36. Create a function that accepts a number and returns its square using an arrow function.");
let r6 = (a) => (a ** 2); 
console.log(r6(5)); // 25

// 37. Create a global variable and access it inside a function.
console.log("37. Create a global variable and access it inside a function.");
let n = "Ayyappa Gayathri";
function global(){
    console.log(`Hello ${n}`);
}

global(); 

// 38. Create a local variable inside a function and try to access it outside. Observe what happens.
console.log("38. Create a local variable inside a function and try to access it outside. Observe what happens.");
function local(){
    let localVar = "Aryan";
    console.log(localVar);
}

local();
// console.log(localVar); 
// ReferenceError - Due to localVar is declared inside the function so its in function scope

// 39. Create one function that calls another function.
console.log("39. Create one function that calls another function.");
function another(){
    local();
}
another(); 

// 40. Create a calculator using separate functions for addition, subtraction, multiplication and division.
console.log("40. Create a calculator using separate functions for addition, subtraction, multiplication and division.");
function addition(a,b){
    console.log((a+b));
}

function subtraction(a,b){
    console.log((a - b));
}

function multiplication(a,b){
    console.log((a * b));
}

function division(a,b){
    console.log((a / b));
}

addition(10,20); // 30
subtraction(20,10); // 10
multiplication(10,20); // 200
division(20,10); // 2