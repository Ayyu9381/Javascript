// 41. Check whether a person's age is greater than 18 AND their salary is greater than ₹20,000 using &&.
let age = 27;
let salary = 93000;

if (age > 18 && salary >= 20000){
    console.log(`Good`);
} else {
    console.log(`okay`)
}

// 42. Check whether a student has scored above 80 OR has received a sports quota using ||.
let marks = 95;
let isQuota = true; 
if (marks > 80 || isQuota === true){
    console.log("Eligible")
} else {
    console.log("Not Eligible")
}

// 43. Create isLoggedIn = true. Use ! to reverse its value.
let isLoggedIn = true;
console.log(!isLoggedIn); // false

// 44. Check whether a number is between 10 and 50 using logical AND.
let number = 25;
if (number >= 10 && number <= 50){
    console.log("number is between 10 and 50");
} else {
    console.log("number is not between 10 and 50");
}

// 45. Check whether a number is less than 10 OR greater than 100.
let num1 = 25;
let result = (num1 < 10 || num1 > 100)? console.log(true) : console.log(false); // false 

// 46. Create variables for username and password. Check whether both match the expected values using logical AND.
let userName = "Ayyappa";
let password = "Admin123"
let res = (userName === "Ayyappa" && password === "Admin123") ? console.log("Matched") : console.log("Not Matched"); // Matched

// 47. Create age = 25 and hasLicense = true. Check whether the person is eligible to drive using logical operators.
let age1 = 25;
let hasLicense = true;
let result1 = (age1 >= 18 && hasLicense === true) ? console.log("Eligible to drive") : console.log("Not Eligible to drive");

// 48. Create a shopping bill with product price ₹500, quantity 3 and discount ₹100. Calculate the final amount.
let productPrice = 500;
let qty = 3;
let subTotal = (productPrice * qty);
let discount = 100;
let finalAmount = (subTotal - discount); 
console.log(`the final amount is: ${finalAmount}`) //1400

// 49. Create variables for basic salary, HRA and DA. Calculate the gross salary.
let basicSalary = 100000;
let da = (0.10 * basicSalary);
let hra = (0.40 * basicSalary);
let grossSalary = (basicSalary + da + hra); // 150000
console.log(grossSalary);

// 50. Create a mini student information program using variables and operators. 
// Store student name, age, five subject marks, calculate total and average, and print all details.

let studentName = "Ayyappa";
let age2 = 27;
let communication = 95;
let coding = 99;
let thinking = 99;
let projects = 96;
let attendance = 98;
let total = (communication + coding + thinking + projects + attendance); // 487
let average = (total/5) // 97.4
console.log(`My name is ${studentName} age ${age2} and I got total marks ${total} with average marks of ${average}`);