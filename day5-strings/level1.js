// Q1. Create a string containing your full name and print it.
let s1 = "Ayyappa Sanneboina";
console.log(s1);

// Q2. Create a string and calculate its length using .length.
let s2 = "Ayyappa";
console.log(s2.length);  

// Q3. Print the first character of a string using its index.
let s3 = "Ayyappa Gayathri Aryan";
console.log(s3[0]);

// Q4. Print the last character of a string using .length.
let s4 = "Ayyappa";
console.log(s4[s4.length - 1]);

// Q5. Print the character at index 3.
let s5 = "Ayyappa";
console.log(s5[3]); // a

// Q6. Create two strings and combine them using the + operator.
let s6 = "Ayyappa";
let s61 = "Gayathri";
console.log(s6 + s61); 

// Q7. Combine your name and age using a template literal.
let name = "Ayyappa";
let age = 28;
let s7 = `${name} ${age}`;
console.log(s7); 

// Q8. Check whether two strings are equal using ===.
let s8 = "JavaScript";
let s81 = "javascript";
console.log(s8 === s81); 

// Q9. Print each character of a string using a for loop.
let s9 = "Javascript"; 
for (let i = 0; i < s9.length; i++){
    console.log(s9[i]);
}

// Q10. Print each character of a string using a for...of loop.
let s10 = "Ayyappa";
for (let cur of s10){
    console.log(cur);
}