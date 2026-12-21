// 1. Create three variables using var, let, and const. Assign your name, age, and city. Print all three.

var name = "Ayyappa";
let age = 27;
const city = "Ongole";

console.log(name);
console.log(age);
console.log(city);

console.log(`My name is ${name} and age is ${age} living in ${city}`);

// 2. Create a variable called firstName and another called lastName. Print your full name.

let firstName = "Ayyappa";
let lastName = "Sanneboina";

console.log(`${firstName} ${lastName}`);

// 3. Create variables for student name, roll number, and college name. Print them using console.log().
let studentName = "Ayyappa";
let rollNumber = 101;
let college = "Parul University";

console.log(`My name is ${studentName} and roll number is ${rollNumber} studied in ${college}`);

// 4. Create variables containing a number, string, boolean, undefined, and null. Print their values.
let productPrice = 28;
let productName = "Apple Laptop";
let inStock = true;
let dis;
let cart = null;

console.log(productPrice);
console.log(productName);
console.log(inStock);
console.log(dis);
console.log(cart);

// 5. Create a variable called price and assign ₹500. Print its data type using typeof.
let price = 500;
console.log(typeof(price)); 

// 6. Create a variable called isStudent and assign true. Check its data type.
let isStudent = true;
console.log(typeof(isStudent));

// 7. Create a variable called myAge and assign your age. Print your age after 5 years.
let myAge = 27;
let afterYears = (myAge + 5);
console.log(`My Age after 5 years is : ${afterYears}`); 

// 8. Create two variables a = 10 and b = 20. Swap their values using a temporary variable.
let a = 10;
let b = 20;
let c = a; // c = 10
a = b; // a = 20
b = c; // b = 10

console.log(`After swap of a = 10 and b = 20 : a becomes ${a} and b becomes ${b}`);

// 9. Create a variable using let and change its value three times. Print the final value.
let d = 20;
d = 25;
d = 30;
d = 35;
console.log(d);

// 10. Create a constant called PI with value 3.14159. Calculate and print the area of a circle with radius 5.
const PI = 3.14159;
let radius = 5;
let area = (PI * (radius ** 2));

console.log(`the area of a circle with radius ${radius} is : ${area}`); // 78.53975