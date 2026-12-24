// 21. Create an array of numbers and check whether the number 25 exists.
console.log("21. Create an array of numbers and check whether the number 25 exists.");
let a1 = [21,225,32,56,85];
let r1 = a1.includes(25); 
console.log(r1); 

// 22. Create an array of numbers and count how many times the number 10 appears.
console.log("22. Create an array of numbers and count how many times the number 10 appears.");
let a2 = [10,25,10,52,36,45]; 
let count = 0;
for (let cur of a2){
    if (cur === 10){
        count++;
    }
}
console.log(count); // 2

// 23. Create an array of numbers and print the elements in reverse order using a loop. Do not use reverse().
console.log("23. Create an array of numbers and print the elements in reverse order using a loop. Do not use reverse().");
let a3 = [10,20,30,40,50];
let r3 = [];
for (let i = a3.length - 1; i >= 0; i--){
    r3.push(a3[i]);
}
console.log(r3);

// 24. Create an array of numbers and calculate the sum of even numbers.
console.log("24. Create an array of numbers and calculate the sum of even numbers.");
let a4 = [2,5,20,45,52,56];
let r4 = 0;
for (let cur of a4){
    if (cur % 2 === 0){
        r4 += cur;
    }
}
console.log(r4); // 130

// 25. Create an array of numbers and calculate the sum of odd numbers.
console.log("25. Create an array of numbers and calculate the sum of odd numbers.");
let a5 = [1,3,4,5,7,10,15];
let r5 = 0;
for (let cur of a5){
    if (cur % 2 !== 0){
        r5 += cur;
    }
}
console.log(r5); // 31

// 26. Create a function that accepts an array and returns its total sum.
console.log("26. Create a function that accepts an array and returns its total sum.");
let a6 = [10,"20","Ayyappa", 50];
function sum(arr){
    let add = 0;
    for (let cur of arr){
        if (typeof(cur) === "number"){
            add += cur;
        }
    }
        return add;
}
let total = sum(a6);
console.log(total);

// 27. Create a function that accepts an array and returns the largest number.
let a7 = [12,5,-85,95,100];
function largest(arr){
    let largest = arr[0];
    for (let cur of arr){
        if (largest < cur){
            largest = cur;
        }
    }
        return largest;
}

let r7 = largest(a7);
console.log(r7);

// 28. Create a function that accepts an array and returns the smallest number.
let a8 = [25,56,85,8,6];
function smallest(arr){
    let smallest = arr[0];
    for (let cur of arr){
        if (smallest > cur){
            smallest = cur;
        }
    }
        return smallest;
}
console.log(smallest(a8))

// 29. Create a function that accepts an array and returns the count of even numbers.
let a9 = [1,2,5,4,6,8];
function even(arr){
    let count = 0;
    for (let cur of arr){
        if (cur % 2 === 0){
            count++;
        }
    }
        return count;
}
console.log(even(a9)); 

// 30. Create a function that accepts an array and checks whether a given value exists. Return true or false.
let a10 = [1,2,30,4,5,6];
function check(arr){
    return arr.includes(3);
}

console.log(check(a10)); 
