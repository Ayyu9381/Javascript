// 31. Use forEach() to print every element in an array.
let print = [10,50,22,32,45];

print.forEach(element => {
    console.log(element);
});

// 32. Use map() to create a new array where every number is multiplied by 2.
console.log("32. Use map() to create a new array where every number is multiplied by 2.");
let nums = [1,2,3,4,5]; 
let a2 = nums.map((value) => value * 2); 
console.log(a2); 
console.log(nums);

// 33. Use map() to create a new array where every number is squared.
console.log("33. Use map() to create a new array where every number is squared.");
let a3 = [10,15,65,70];
let r3 = a3.map((cur) => {
    return cur ** 2;
});
console.log(r3);
console.log(a3); 

// 34. Use filter() to get only even numbers from an array.
console.log("34. Use filter() to get only even numbers from an array.");
let a4 = [10,52,36,45];
let r4 = a4.filter((cur) => (cur % 2 === 0));
console.log(r4);
console.log(a4);

// 35. Use filter() to get numbers greater than 50.
console.log("35. Use filter() to get numbers greater than 50.");
let a5 = [10,50,456,458,70,4];
let r5 = a5.filter((cur) => (cur > 50));
console.log(r5);

// 36. Use find() to find the first number greater than 25.
console.log("36. Use find() to find the first number greater than 25.");
let a6 = [10,45,85,9,58,5,78];
let r6 = a6.find((ele) => (ele > 25));
console.log(r6); 

// 37. Use includes() to check whether "Mango" exists in a fruit array.
console.log("37. Use includes() to check whether 'Mango' exists in a fruit array.");
let a7 = [10,20,"Mango","Ayyappa"];
let r7 = a7.includes("Mango");
console.log(r7); 

// 38. Use indexOf() to find the position of "Apple" in an array.
console.log("38. Use indexOf() to find the position of 'Apple' in an array.");
let a8 = ["Apple", "Ayyappa", "Gayathri", "Aryan"];
let r8 = a8.indexOf("Apple"); 
console.log(r8); 

// 39. Use reduce() to calculate the sum of all numbers in an array.
console.log("39. Use reduce() to calculate the sum of all numbers in an array.");
let a9 = [1,2,3,4,5,6,7,8,9,10];
let r9 = a9.reduce((total, value) => total + value, 0); 
console.log(r9);
console.log(a9); 

// 40. Use sort() to arrange numbers in ascending order. (Hint: use a numeric comparison callback.)
let arr = [50, 10, 100, 25, 5, 80];

let result = arr.sort((a, b) => {
    return a - b;
});

console.log(result);