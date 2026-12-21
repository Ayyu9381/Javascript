// 21. Create x = 10. Use the += operator to add 5.
let x = 10;
x += 5;

console.log(`After adding to the x: ${x}`); // 15

// 22. Create y = 50. Use the -= operator to subtract 20.
let y = 50;
y -= 20;
console.log(`After subtracting the 20 y becomes: ${y}`); // 30

// 23. Create a = 10. Use the *= operator to multiply it by 5.
let a = 10;
a *= 5;
console.log(`After multiplying by 5 a becomes: ${a}`); // 50

// 24. Create b = 100. Use the /= operator to divide it by 4.
let b = 100;
b /= 4;
console.log(`After division it by 4 "b" becomes: ${b}`) // 25

// 25. Create c = 25. Use the %= operator with 4.
let c = 25;
c %= 4;
console.log(`After doing the operation with 4 "c" becomes: ${c}`)  // 1

// 26. Create count = 5. Increment it using ++ and print the result.
let count = 5;
count++;
console.log(count); // 6

// 27. Create count1 = 10. Decrement it using -- and print the result.
let count1 = 10;
count1--;
console.log(count1);

// 28. Create a1 = 5. Print the result of a++, then print a again. Understand the difference.
let a1 = 5;
let b1 = a1++; 
console.log(b1); // 5
console.log(a1); // 6

// 29. Create b = 5. Print the result of ++b, then print b again. Understand the difference.
let b2 = 5;
let c2 = ++b2;
console.log(c2); // 6
console.log(b2); // 6

// 30. Create amount = 1000. Increase it by 18% using assignment operators. Print the final amount.
let amount = 1000;
let org = amount;
amount *= 0.18;
let finalAmt = (org + amount);
console.log(`the final amount: ${finalAmt}`); 