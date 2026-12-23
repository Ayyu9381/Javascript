// 21. Create a function that returns the sum of two numbers.
console.log("21. Create a function that returns the sum of two numbers.");
function sum(a,b){
    let c = (a + b);
    return c;
}

let r1 = sum(10,20);
console.log(r1); 

// 22. Create a function that returns the difference between two numbers.
console.log("22. Create a function that returns the difference between two numbers.");
function sub(a,b){
    let c = a - b;
    return c;
}
let r2 = sub(10,20); 
console.log(r2); // -10

// 23. Create a function that returns the largest of two numbers.
console.log("23. Create a function that returns the largest of two numbers.");
function largest(a,b){
    if (a > b){
        return `${a} is largest number`;
    } else {
        return `${b} is largest number`;
    }
}
let r3 = largest(10,20); // 20
console.log(r3); 

// 24. Create a function that returns true if a number is even, otherwise false.
console.log("24. Create a function that returns true if a number is even, otherwise false.");
function even(num){
    if (num%2 === 0){
        return true;
    } else {
        return false;
    }
}

let r4 = even(40);
console.log(r4); // true

// 25. Create a function that returns the factorial of a number.
console.log("25. Create a function that returns the factorial of a number."); 
function fact(num){
    let factorial = 1;
    for (let i = 1; i <= num; i++){
        factorial *= i;
    }
        return factorial;
}
let r5 = fact(5);
console.log(r5); // 120

// 26. Create a function that returns the sum of numbers from 1 to n.
console.log("26. Create a function that returns the sum of numbers from 1 to n.");
function sumOf(num){
    return ((num * (num+1))/2);
}
let r6 = sumOf(10);
console.log(r6); 

// 27. Create a function that returns the number of digits in a given number.
console.log("27. Create a function that returns the number of digits in a given number.")
function count(num){ 
    let count = 0;
    let result = 0;
    while(num > 0){
        let lastDigit = (num % 10);
        result = result + lastDigit;
        num = Math.floor(num/10);
        count++
    }
    return count;
}
let r7 = count(123); 
console.log(r7); // 3

// 28. Create a function that returns the reverse of a given number.
function rev(num){
    let reverse = 0;
    while (num > 0){
        let lastDigit = (num % 10);
        reverse = (reverse * 10) + lastDigit;
        num = Math.floor(num / 10);
    }
    return reverse;
}
let r8 = rev(123456789);
console.log(r8); 

// 29. Create a function that checks whether a number is prime and returns true or false.
function prime(n){
    if (n <= 1){
        return false;
    } else {
        for (let i = 2; i < n; i++){
            if (n % i === 0){
                return false;
            } 
        }
            return true;
    }
}
let r9 = prime(23); 
console.log(r9); 

// 30. Create a function that checks whether a given number is a palindrome.
let org;  
function pali(num){
    org = num;
    let result = 0;
    while (num > 0){
        let lastDigit = (num % 10);
        result = (result * 10) + lastDigit;
        num = Math.floor(num / 10);
    }
        return result; 
}

let r10 = pali(123212);
console.log(r10);
if (org === r10) {
    console.log("palindrome")
} else {
    console.log("Not palindrome")
}