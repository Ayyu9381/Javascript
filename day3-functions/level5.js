// 41. Create a function that calculates an employee's salary after adding a bonus.
console.log("41. Create a function that calculates an employee's salary after adding a bonus.");
function employee(salary, bonus){
     let totalSalary = (salary + bonus);
     return totalSalary;
}

let r1 = employee(80000,10000);
console.log(r1); // 90000

// 42. Create a function that calculates GST on a product price and returns the total price.
console.log("42. Create a function that calculates GST on a product price and returns the total price.");
function price(productPrice,gst){
     let gstTotal = productPrice * (gst/100);
     let total = productPrice + gstTotal;
     return total;
}

let r2 = price(1000,5);
console.log(r2); // 1050

// 43. Create a function that calculates the final bill amount after applying a discount.
console.log("43. Create a function that calculates the final bill amount after applying a discount.");
function final(price,dis){
     let finalAmt = price - dis;
     return finalAmt;
}
let r3 = final(1000,50);
console.log(r3); // 950

/* 
    44. Create a function that accepts a student's marks and returns their grade:
     - 90 and above: A
     - 75–89: B
     - 50–74: C
     - Below 50: Fail
*/
console.log("44. Create a function that accepts a student's marks and returns their grade");
function grade(marks){
     if (marks >= 90 && marks <= 100){
          return "Grade A";
     } else if (marks >= 75 && marks <= 89){
          return "Grade B";
     } else if (marks >= 50 && marks <= 74){
          return "Grade C";
     } if (marks < 50 && marks >= 0){
          return "Fail";
     } else {
          return "Invaild"
     }
}

let r4 = grade(80);
console.log(r4); 

// 45. Create a function that accepts a number and returns the Fibonacci series up to that number of terms.
console.log("45. Create a function that accepts a number and returns the Fibonacci series up to that number of terms.");
function fibo(n){
     let a = 0;
     let b = 1;
     let series = [];
     for (let i = 1; i <= n; i++){
          series.push(a);
          let c = a + b;
          a = b;
          b = c;
     }
     return series;
}

let r5 = fibo(10);
console.log(r5);

// 46. Create a function that counts how many even numbers exist between two given numbers.
console.log("46. Create a function that counts how many even numbers exist between two given numbers.");
function count(a,b){
     let count = 0;
     for(let i = a; i <= b; i++){
          if (i % 2 === 0){
               count++;
          }
     }
     return count;
}
let r6 = count(10,100);
console.log(r6); 

// 47. Create a function that accepts a number and returns the sum of its digits.
console.log("47. Create a function that accepts a number and returns the sum of its digits.");
function sum(num){
     let total = 0;
     while (num > 0){
          let lastDigit = (num % 10);
          total = total + lastDigit;
          num = Math.floor(num / 10);
     }
          return total;
}

let r7 = sum(123);
console.log(r7); // 6

/* 48. Create a function that accepts a shopping bill amount and calculates a discount:
     - Below ₹1,000: No discount
     - ₹1,000–₹4,999: 5%
     - ₹5,000–₹9,999: 10%
     - ₹10,000 and above: 15%
*/
console.log("48. Create a function that accepts a shopping bill amount and calculates a discount:");
function discount(billAmt){
     let dis;
     if (billAmt < 1000){
          dis = 0;
     } else if (billAmt >= 1000 && billAmt <= 4999){
          dis = billAmt * (5/100);
     } else if (billAmt >= 5000 && billAmt <= 9999){
          dis = billAmt * (10/100);
     } else if (billAmt >= 10000){
          dis = billAmt * (15/100)
     } else {
          dis = "Invaild";
     }
          return dis;
}
let r8 = discount(15000);
console.log(r8); // 2,250

// 49. Create a function that accepts product price and quantity, then returns the total bill amount.
console.log("49. Create a function that accepts product price and quantity, then returns the total bill amount.");
function totalBill(price, qty) {
    return price * qty;
}

let result = totalBill(500, 5);
console.log(result); // 2500

/* 50. Create a mini POS billing program using functions:
     - addProduct() – accepts product name, price and quantity.
     - calculateTotal() – calculates the total bill.
     - applyDiscount() – applies a discount.
     - generateBill() – displays the final bill.
*/  

console.log("50. Create a mini POS billing program using functions:");
function addProduct(name,price,qty){
     return {name, price, qty};
}
let product = addProduct("Apple",30,5);

function calculateTotal(){
     let totallBill = product.price * product.qty;
     return totallBill;
}

let bill = calculateTotal();

function applyDiscount(dis){
     let disco = bill * (dis/100);
     let totalAfterDis = bill - disco;
     return {
          disco,
          totalAfterDis
     };
}
let disc = applyDiscount(5);
function generateBill(){
     return {
          product,bill,disc
     }
}

let r10 = generateBill();
console.log(r10); 