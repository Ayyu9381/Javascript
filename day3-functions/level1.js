// 1. Write a function declaration named greet() that prints "Hello, JavaScript!".
console.log("1. Write a function declaration named greet() that prints 'Hello, JavaScript!'.")
function greet(){
    console.log("Hello, JavaScript!");
}

greet(); 

// 2. Write a function named welcome() that prints "Welcome to AndhraPOS".
console.log('2. Write a function named welcome() that prints "Welcome to AndhraPOS".')
function welcome(){
    let platform = "AndhraPOS";
    console.log(`Welcome to ${platform}`);
}

welcome();

// 3. Create a function named showNumber() that prints the number 100.
console.log("3. Create a function named showNumber() that prints the number 100.");
function showNumber(){
    console.log(100);
}

showNumber(); 

// 4. Create a function named add() that adds two numbers and prints the result.
console.log("4. Create a function named add() that adds two numbers and prints the result.");
function add(a,b){
    console.log(a + b);
}

add(100,200); // 300  

// 5. Create a function named subtract() that subtracts two numbers and prints the result.
console.log("5. Create a function named subtract() that subtracts two numbers and prints the result.");
function subtract(a,b){
    console.log(a - b)
}

subtract(20,10); // 10

// 6. Create a function named multiply() that multiplies two numbers and prints the result.
console.log(" 6. Create a function named multiply() that multiplies two numbers and prints the result.");
function multiply(a,b){
    console.log(a*b)
}

multiply(10,20); // 200

// 7. Create a function named divide() that divides two numbers and prints the result.
function divide(a,b){
    console.log(a/b);
}

divide(10,20); // 0.5

// 8. Write a function that prints numbers from 1 to 10 using a for loop.
console.log("8. Write a function that prints numbers from 1 to 10 using a for loop.");
let n = 10;
function numbers(){
    for (let i = 1; i <= n; i++){
        console.log(i);
    }
}

numbers(); 

// 9. Write a function that prints all even numbers from 1 to 50.
console.log("9. Write a function that prints all even numbers from 1 to 50.");
let evenEnd = 50;
function even(){
    for (let j = 1; j <= evenEnd; j++){
        if (j % 2 === 0){
            console.log(j);
        }
    }
}

even(); 

// 10. Write a function that prints the multiplication table of 5.
console.log("10. Write a function that prints the multiplication table of 5.");
let t = 5;
function table(){
    for (let i = 1; i <= 10; i++){
        console.log(`${t} * ${i} = ${t * i}`)
    }
}
table();