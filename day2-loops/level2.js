// 11. Print numbers from 1 to 10 using a while loop.
console.log("11. Print numbers from 1 to 10 using a while loop.");
let i = 1;
while(i <= 10){
    console.log(i);
    i++;
}
// 12. Print numbers from 10 to 1 using a while loop.
console.log("12. Print numbers from 10 to 1 using a while loop.");
let j = 10;
while(j >= 1){
    console.log(j);
    j--;
}

// 13. Print even numbers from 1 to 30 using a while loop.
console.log("13. Print even numbers from 1 to 30 using a while loop.");
let start = 1;
while (start <= 30){
    if (start % 2 === 0){
        console.log(start);
    }
    start++;
}

// 14. Calculate the sum of numbers from 1 to 100 using a while loop.
console.log("14. Calculate the sum of numbers from 1 to 100 using a while loop.");
let a = 1
let sum = 0;
while (a <= 100){
    sum = sum + a;
    a++;
}
console.log(`the sum of numbers from 1 to 100: ${sum}`);

// 15. Print the multiplication table of 7 using a while loop.
console.log("15. Print the multiplication table of 7 using a while loop.");
let table = 7;
let mul = 1;
while (mul <= 10){
    console.log(`${table} * ${mul} = ${table * mul}`);
    mul++;
}

// 16. Print numbers from 1 to 10 using a do...while loop.
console.log("16. Print numbers from 1 to 10 using a do...while loop.");
let b = 1;
do {
    console.log(b);
    b++;
} while(b <= 10);

// 17. Print numbers from 10 to 1 using a do...while loop.
console.log("17. Print numbers from 10 to 1 using a do...while loop.");
let c = 10;
do {
    console.log(c);
    c--;
} while (c >= 1);

// 18. Calculate the sum of odd numbers from 1 to 50 using a do...while loop.
console.log("18. Calculate the sum of odd numbers from 1 to 50 using a do...while loop.");
let sumOdd = 0;
let oddStart = 1;
do {
    if (oddStart % 2 !== 0){
        sumOdd = sumOdd + oddStart;
    }
    oddStart++;
} while (oddStart <= 50);

console.log(sumOdd);  // 625

// 19. Print the multiplication table of a variable using a do...while loop.
console.log("19. Print the multiplication table of a variable using a do...while loop.");
let tableVar = 6;
let d = 1;
do {
    console.log(`${tableVar} * ${d} = ${tableVar * d}`);
    d++;
} while (d <= 10);

// 20. Demonstrate the difference between while and do...while when the initial condition is false.
// Answer: while checks the condition before executing the loop body. If the condition is false initially, the loop doesn't execute.

// do...while executes the loop body first and checks the condition afterward. Therefore, it executes at least once, even if the condition is initially false.