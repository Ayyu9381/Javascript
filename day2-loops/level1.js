// 1. Print numbers from 1 to 10 using a for loop.
console.log("1. Print numbers from 1 to 10 using a for loop.");
let num1;
for (i = 1; i <= 10;i++){
    console.log(i);
}

// 2. Print numbers from 10 to 1 using a for loop.
console.log("2. Print numbers from 10 to 1 using a for loop.");
for (i = 10; i >= 1; i--){
    console.log(i);
}

// 3. Print all even numbers from 1 to 20.
console.log("3. Print all even numbers from 1 to 20.");
for (i = 1; i <= 20; i++){
    if (i%2 === 0){
        console.log(i);
    } 
}
// 4. Print all odd numbers from 1 to 20.
console.log("4. Print all odd numbers from 1 to 20.");
for (i = 1; i <= 20; i++){
    if (i % 2 !== 0){
        console.log(i);
    }
}
// 5. Print numbers from 1 to 50, increasing by 5.
console.log('5. Print numbers from 1 to 50, increasing by 5.');
for (i = 1; i <= 50; i += 5){
    console.log(i);
}

// 6. Print numbers from 20 to 100, increasing by 10.
console.log("6. Print numbers from 20 to 100, increasing by 10.");
for (i = 20; i <= 100; i += 10){
    console.log(i);
} // 20,30,40,50,60,70,80,90,100

// 7. Print the multiplication table of 5.
console.log("7. Print the multiplication table of 5.");
let table = 5;
for (i = 1; i <= 10; i++){
    console.log(`${table} * ${i} = ${table * i}`);
}

// 8. Print the multiplication table of a number stored in a variable.
console.log("8. Print the multiplication table of a number stored in a variable.");
let mulTable = 10;
for (i = 1; i <= 10; i++){
    console.log(`${mulTable} * ${i} = ${mulTable * i}`);
}

// 9. Calculate the sum of numbers from 1 to 10.
console.log("9. Calculate the sum of numbers from 1 to 10.");
let sum = 0;
for (i = 1; i <= 10; i++){
    sum = sum + i;
}

    console.log(`the sum of numbers from 1 to 10: ${sum}`); // 55

// 10. Calculate the sum of even numbers from 1 to 50.
console.log("10. Calculate the sum of even numbers from 1 to 50.");
let evenSum = 0;
for (i = 1; i <= 50; i++){
    if (i % 2 === 0){
        evenSum = evenSum + i;
    }
}

console.log(`the sum of even numbers from 1 to 50: ${evenSum}`); // 650