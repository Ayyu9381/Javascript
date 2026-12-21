// 31. Check whether 10 is greater than 5 using >.
let a = 10;
let b = 5;
if (a > b){
    console.log(`${a} is greater then ${b}`);
} else {
    console.log(`${b} is greater then ${a}`)
}

// 32. Check whether 10 is smaller than 5 using <.
if (a < b){
    console.log(`${a} is smaller then ${b}`);
} else {
    console.log(`${b} is smaller then ${a}`)
}
// 33. Check whether 20 is greater than or equal to 20.
let num1 = 20;
let num2 = 20;
console.log(num1 >= num2); // true

// 34. Check whether 15 is less than or equal to 10.
let num3 = 15;
let num4 = 10;
console.log(num3 <= num4); // false

// 35. Compare two numbers using ==.
let num5 = 10;
let num6 = "10";
console.log(num5 == num6); // true
// 36. Compare two numbers using ===.
console.log(num5 === num6); // false

// 37. Check the difference between 5 == "5" and 5 === "5".
/*  
    Ans: (5 == "5") will gives true because js will implicitly changes "5" string number data type 5 and compares and in (5 === "5") 
    strict js syntax and which will allows js to change the string to number so it will gives false 
*/

// 38. Check whether 100 is not equal to 50 using !=.
if (100 != 50){
    console.log(true);
} else {
    console.log(false);
} // true 

// 39. Check whether 100 is not strictly equal to "100" using !==.
if (100 !== "100"){
    console.log(true);
} else {
    console.log(false);
} // true 

// 40. Create two variables containing ages 25 and 30. Compare which age is greater using comparison operators.
let age1 = 25;
let age2 = 30;
if (age1 > age2){
    console.log(`${age1} is greater then ${age2}`);
} else {
    console.log(`${age2} is greater then ${age1}`);
}