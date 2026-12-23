// 11. Create a function that accepts a name and prints "Hello, [name]".
console.log('11. Create a function that accepts a name and prints "Hello, [name]".');
function hello(name) {
    console.log(`Hello, ${name}`);
}
hello("Ayyappa"); 

// 12. Create a function that accepts two numbers and prints their sum.
console.log("12. Create a function that accepts two numbers and prints their sum.");
function add(a,b) {
    console.log(a+b);
}
add(10,20);

// 13. Create a function that accepts three numbers and prints their average.
console.log('13. Create a function that accepts three numbers and prints their average.');
function average(a,b,c) {
    let total = (a + b + c);
    let avg = (total/3);
    return avg;
}

let result = average(10,20,30);
console.log(result); // 20

// 14. Create a function that accepts a number and prints whether it is even or odd.
console.log('14. Create a function that accepts a number and prints whether it is even or odd.');
function check(num){
    if (num % 2 === 0){
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

check(5); // odd
check(4); // even

// 15. Create a function that accepts a number and checks whether it is positive, negative or zero.
console.log("15. Create a function that accepts a number and checks whether it is positive, negative or zero.");
function checkNum(num){
    if (num === 0){
        return "Zero";
    } else if (num > 0){
        return "Positive";
    } else {
        return "Negative";
    }
}

let res = checkNum(50);
console.log(res);

// 16. Create a function that accepts two numbers and prints the largest number.
console.log('16. Create a function that accepts two numbers and prints the largest number.');
function largest(a,b){
    if (a > b){
        console.log(`${a} is the largest number than ${b}`);
    } else {
        console.log(`${b} is the largest number than ${a}`);       
    }
}

largest(50,100);

// 17. Create a function that accepts a number and prints its multiplication table.
console.log("17. Create a function that accepts a number and prints its multiplication table.");
function table(num){
    for (let i = 1; i <= 10; i++){
        console.log(`${num} * ${i} = ${num * i}`);
    }
}

table(5);

// 18. Create a function that accepts a number and calculates its square.
console.log("18. Create a function that accepts a number and calculates its square.")
function squ(num){
    console.log(`${num ** 2}`);
}
squ(2); // 4

// 19. Create a function that accepts a number and calculates its cube.
console.log("19. Create a function that accepts a number and calculates its cube.");
function cube(num){
    console.log(`${num ** 3}`);
}
cube(2); // 8

// 20. Create a function that accepts a number and checks whether it is divisible by both 3 and 5.
function divisible(num){
    if ((num % 3 === 0) && (num % 5 === 0)){
        console.log(`${num} is divisible by both 3 and 5`)
    } else {
        console.log(`${num} is not divisible by both 3 and 5`)
    }
}

divisible(15); // divisible
divisible(12); // not divisible