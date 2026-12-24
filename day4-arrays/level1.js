// 1. Create an array containing five numbers and print the entire array.
console.log("1. Create an array containing five numbers and print the entire array.");
let a1 = [10,20,30,40,50];
console.log(a1);

// 2. Create an array containing five fruits and print the first fruit.
console.log("2. Create an array containing five fruits and print the first fruit.");
let a2 = ["Apple", "Banana", "Grapes", "Mango", "Orange"];
console.log(a2[0]); 

// 3. Create an array containing five student names and print the last student.
console.log("3. Create an array containing five student names and print the last student.");
let a3 = ["Ayyappa", "Gayathri", "Aryan", "Srinivasa Rao", "Padmavathi"];
console.log(a3[a3.length - 1]); 

// 4. Create an array of 10 numbers and print its length.
console.log("4. Create an array of 10 numbers and print its length.");
let a4 = [10,20,30,40,50,60,70,80,90,100];
console.log(a4.length); 

// 5. Create an array containing five numbers and print the element at index 2.
console.log("5. Create an array containing five numbers and print the element at index 2.");
let a5 = [10,20,30,40,50];
console.log(a5.at(2));

// 6. Create an array of five numbers and update the first element to 100. Print the updated array.
console.log("6. Create an array of five numbers and update the first element to 100. Print the updated array.");
let a6 = [10,20,30,40,50]; 
a6[0] = 100;
console.log(a6); 

// 7. Create an array of five fruits and replace the third fruit with "Mango".
console.log("7. Create an array of five fruits and replace the third fruit with 'Mango'.");
let a7 = ["Apple", "Banana", "Grapes", "Mango", "Orange"];
let res = a7.splice(2,1,"Mango");
console.log(a7); 

// 8. Create an array containing five numbers and print each element using a for loop.
console.log("8. Create an array containing five numbers and print each element using a for loop.");
let a8 = [10,20,30,40,50]; 
for (let i = 0; i < a8.length; i++){
    console.log(a8[i]);
}

// 9. Create an array containing five numbers and print each element using a while loop.
console.log("9. Create an array containing six numbers and print each element using a while loop.");
let a9 = [1, "Ayyappa", 2 , "Gayathri", 3 , "Aryan"]; 
let i = 0;
while (i < a9.length){
    console.log(a9[i]);
    i++;
}
// 10. Create an array containing five numbers and calculate their total using a for loop.
console.log("10. Create an array containing five numbers and calculate their total using a for loop.");
let a10 = [10,20,30,40,50]; 
let total = 0; 
for (let i = 0; i < a10.length; i++){
    total = total + a10[i];
}

console.log(total); // 150