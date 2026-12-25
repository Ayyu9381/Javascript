// Q21. Find the position of "Developer" in "React Developer" using indexOf().
let s21 = "React Developer";
console.log(s21.indexOf("Developer"));

// Q22. Check whether "JavaScript" contains "Script" using includes().
let s22 = "JavaScript";
console.log(s22.includes("Script"));

// Q23. Replace "JavaScript" with "TypeScript" in "I love JavaScript".
let s23 = "I love JavaScript";
console.log(s23.replace("JavaScript","TypeScript"));

// Q24. Replace all occurrences of "apple" with "mango" in "apple apple apple" using replaceAll().
let s24 = "apple apple apple";
console.log(s24.replaceAll("apple", "Mango"));

// Q25. Split "Apple,Banana,Orange,Mango" into an array using split().
let s25 = "Apple,Banana,Orange,Mango"; 
console.log(s25.split(","));
// Q26. Split "Hello World" into individual characters using split("").
let s26 = "Hello World";
console.log(s26.split(""));

// Q27. Join the array ["React", "JavaScript", "Node"] into one string separated by spaces using join().
let s27 = ["React", "JavaScript", "Node"];
console.log(s27.join(" ")); 

// Q28. Count how many times the letter "a" appears in "banana" using a loop.
let s28 = "banana";
let count = 0;
for (let cur of s28){
    if (cur === "a"){
        count++;
    }
}

console.log(count);

// Q29. Check whether "AndhraPOS" contains "POS" without considering uppercase or lowercase differences.
let s29 = "AndhraPOS";
console.log(/POS/.test(s29)); 

// Q30. Create a function that accepts a name and returns it with the first letter in uppercase and the remaining letters in lowercase.
function print(name){
    return name[0].toUpperCase() + name.slice(1).toLowerCase();
}

console.log(print("aYYAPPa"));
