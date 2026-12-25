// 41. You have a product price array: Calculate the total price of all products.
console.log("41. You have a product price array: Calculate the total price of all products.");
let prices = [100, 250, 500, 750, 1000];
function sum(arr){
    let total = 0;
    for (let cur of arr){
        total += cur;
    }
        return total;
}

console.log(sum(prices));  // 2600

// 42. You have a shopping cart: Calculate the total bill amount.
console.log("42. You have a shopping cart: Calculate the total bill amount.");
let cart = [
    { name: "Apple", price: 30, qty: 5 },
    { name: "Milk", price: 50, qty: 2 },
    { name: "Bread", price: 40, qty: 3 }
];

function totalBill(arr){
    let total = 0;
    for (let cur of arr){
        let prod =( cur.price * cur.qty);
        total += prod;
    }
        return total;
}

console.log(totalBill(cart)); 

// 43. Create an array of student marks and calculate the average marks.
console.log("43. Create an array of student marks and calculate the average marks.");
let marks = [78,95,90,95,67];
function average(arr){
    let total = 0; 
    let count = 0;
    for (let cur of arr){
        total += cur;
        count++;
    }
    let avg = (total / count);
    return avg;
}

console.log(average(marks));

// 44. Create an array of student marks and count how many students passed. Passing marks are 35 or above.
console.log("44. Create an array of student marks and count how many students passed. Passing marks are 35 or above.");
let studentMarks = [100,98,85,45,34,78];
function pass(arr){
    let count = 0;
    for (let cur of arr){
        if (cur < 35){
            count++;
        }
    }
    return count;
}
console.log(pass(studentMarks));

// 45. Create an array of employee salaries and calculate the highest salary.
console.log("45. Create an array of employee salaries and calculate the highest salary.");
let salaries = [85000,98555,100000,45685];
let highest = salaries[0];
for (let cur of salaries){
    if (cur > highest){
        highest = cur;
    }
}

console.log(highest); 

// 46. Create an array of product objects containing name and price. Find the product with the highest price.
console.log("46. Create an array of product objects containing name and price. Find the product with the highest price.");
let products = [
    { name : "Apple Phone", price : 20000},
    { name : "Sumsung Phone", price : 4000},
    { name : "Nokia Phone", price : 30000}
]
let high = products[0].price;
for (let cur of products){
    if (cur.price > high){
        high = cur.price;
    }
}
console.log(high);

// 47. Create an array of numbers and remove duplicate values to create a new array. Do not use Set.
console.log("47. Create an array of numbers and remove duplicate values to create a new array. Do not use Set.");
let a7 = [12,12,5,4,5,75,85,85,78,78,75];
let r8 = [];

for (let cur of a7){
    if (!r8.includes(cur)){
        r8.push(cur);
    }
}
console.log(r8);
console.log(a7);

let r81 = a7.filter((num, index) => {
    return a7.indexOf(num) === index;
})
console.log(r81);

// 48. Create two arrays of numbers and combine them into a single array without using concat().
console.log("48. Create two arrays of numbers and combine them into a single array without using concat().");
let a1 = [10,20,30,40,50,60];
let a2 = ["Ayyappa", "Gayathri", "Aryan"];
let a3 = a1.concat(a2);
console.log(a3); 

// 49. Create a function that accepts a shopping cart array and a discount percentage, 
// then returns the final bill after applying the discount.
console.log("49. Create a function that accepts a shopping cart array and a discount percentage,then returns the final bill after applying the discount.")
function shoppingCart(cart, discount) {
    let total = 0;

    for (let price of cart) {
        total += price;
    }

    let discountAmount = total * discount / 100;

    let finalBill = total - discountAmount;

    return finalBill;
}

let c = [100, 200, 300, 400];

let result = shoppingCart(c, 10);

console.log(result);

/* 
   50. Mini AndhraPOS Inventory Program
    Create a small inventory program using functions:
    - addProduct() – adds a product with name, price, and quantity.
    - displayProducts() – displays all products.
    - calculateInventoryValue() – calculates total stock value (price × quantity).
    - findProduct() – searches for a product by name.
    - lowStockProducts() – displays products with quantity below 5.
*/ 

let product = [
    { name: "LED Bulb", price: 120, quantity: 10 },
    { name: "Wire", price: 500, quantity: 3 },
    { name: "Switch", price: 80, quantity: 15 },
    { name: "Fan", price: 1500, quantity: 2 }
];

// 1. Add Product
function addProduct(name, price, quantity) {

    let newProduct = {
        name: name,
        price: price,
        quantity: quantity
    };

    product.push(newProduct);

    console.log("Product added successfully!");
}

// 2. Display Products
function displayProducts() {

    console.log("----- Product List -----");

    for (let item of product) {
        console.log(
            "Name:", item.name,
            "| Price:", item.price,
            "| Quantity:", item.quantity
        );
    }
}

// 3. Calculate Inventory Value
function calculateInventoryValue() {

    let total = product.reduce((sum, product) => {
        return sum + (product.price * product.quantity);
    }, 0);

    return total;
}

// 4. Find Product
function findProduct(name) {

    let result = product.find((product) => {
        return product.name.toLowerCase() === name.toLowerCase();
    });

    if (result) {
        console.log("Product Found:", result);
    } else {
        console.log("Product Not Found!");
    }
}

// 5. Low Stock Products
function lowStockProducts() {

    let result = product.filter((product) => {
        return product.quantity < 5;
    });

    console.log("----- Low Stock Products -----");

    console.log(result);
}

// Function Calls
addProduct("MCB", 250, 8);

displayProducts();

console.log("Total Inventory Value:", calculateInventoryValue());

findProduct("Wire");

lowStockProducts();