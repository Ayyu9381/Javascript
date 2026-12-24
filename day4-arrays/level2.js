// 11. Create an array of five fruits and add "Orange" at the end using push().
console.log("11. Create an array of five fruits and add 'Orange' at the end using push().")
let a1 = ["Apple", "Banana", "Pear", "Grapes", "Pomegranate"]; 
a1.push("Orange");
console.log(a1); 

// 12. Create an array of five numbers and remove the last element using pop().
console.log("12. Create an array of five numbers and remove the last element using pop().");
let a2 = [10,20,30,40,50]; 
a2.pop();
console.log(a2); 

// 13. Create an array of five fruits and add "Apple" at the beginning using unshift().
console.log("13. Create an array of five fruits and add 'Apple' at the beginning using unshift().");
let a3 = ["Banana", "Pear", "Grapes", "Pomegranate", "Orange"]; 
a3.unshift("Apple"); 
console.log(a3); 

// 14. Create an array of five numbers and remove the first element using shift().
console.log("14. Create an array of five numbers and remove the first element using shift().");
let a4 = [1,2,3,4,5]; 
a4.shift(); 
console.log(a4); 

// 15. Create an array of 10 numbers and print only even numbers.
console.log("15. Create an array of 10 numbers and print only even numbers."); 
let a5 = [20,15,56,78,25,52,36,45,25,45]; 
let e = [];
function even(arr){
    for(let i = 0; i < arr.length; i++){
        if (arr[i] % 2 === 0){
            e.push(arr[i]);
        }
    }
        console.log(e);
}

even(a5); 

// Using for... of 
let newArray = []

for(let arr of a5){
    if (arr % 2 === 0){
        newArray.push(arr);
    }
}

console.log(newArray);

// 16. Create an array of 10 numbers and print only odd numbers.
console.log("16. Create an array of 10 numbers and print only odd numbers.");
let a6 = [20,15,56,78,25,52,36,45,25,45]; 
let newa6 = []; 

for (let cur of a6){
    if (cur % 2 !== 0){
        newa6.push(cur);
    }
}

console.log(newa6); 
// 17. Create an array of numbers and count how many numbers are greater than 50.
console.log("17. Create an array of numbers and count how many numbers are greater than 50.");
let a7 = [10,52,45,85,95,85]; 
let count = 0;
for (let cur of a7){
    if (cur > 50){
        count++;
    }
}
console.log(count); 

// 18. Create an array of numbers and find the largest number using a loop.
console.log(",8. Create an array of numbers and find the largest number using a loop.");
let a8 = [10,20,45,5,95,1,0,-89,-95]; 
let largest = a8[0]; 
for (let i = 1; i < a8.length; i++){
    if (largest < a8[i]){
        largest = a8[i];
    }
}

console.log(largest); // 95

// 19. Create an array of numbers and find the smallest number using a loop.
console.log("19. Create an array of numbers and find the smallest number using a loop.");
let a9 = [10,20,45,5,95,1,0,-89,-95]; 
let smallest = a9[0]; 
for (let i = 1; i < a9.length; i++){
    if (smallest > a9[i]){
        smallest = a9[i];
    }
}
console.log(smallest);

// 20. Create an array of numbers and calculate the average.
console.log("20. Create an array of numbers and calculate the average.");
let a10 = [1,2,3,4,5];
let cou = 0;
let total = 0;
for (let cur of a10){
    total += cur;
    cou++;
}

let average = (total/cou); 
console.log(average); // 3