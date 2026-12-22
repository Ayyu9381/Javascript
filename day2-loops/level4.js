// 31. Print numbers from 1 to 20, but stop when the number reaches 10 using break.
console.log("31. Print numbers from 1 to 20, but stop when the number reaches 10 using break.");
for (let a = 1; a <= 20; a++){
    console.log(a)
    if (a === 10) {break;};
}

// 32. Print numbers from 1 to 20, skipping number 10 using continue.
console.log("32. Print numbers from 1 to 20, skipping number 10 using continue.");
for (let b = 1; b <= 20; b++){
     if (b === 10) {continue;};
    console.log(b)
}
// 33. Print numbers from 1 to 100, stopping when you find the first number divisible by 13.
console.log("33. Print numbers from 1 to 100, stopping when you find the first number divisible by 13.");
for (let c = 1; c <= 100; c++){
    console.log(c);
    if (c % 13 === 0) {break;};
}

// 34. Print numbers from 1 to 30, skipping all odd numbers using continue.
console.log("34. Print numbers from 1 to 30, skipping all odd numbers using continue.");
for (let d = 1; d <= 30; d++){
    if (d % 2 !== 0){continue;};
    console.log(d);
}

// 35. Print numbers from 1 to 50, stopping when the sum exceeds 100.
console.log("35. Print numbers from 1 to 50, stopping when the sum exceeds 100.");
let sum = 0;
for (let e = 1; e <= 50; e++){
    sum += e;
    console.log(e);
    if (sum > 100) {break;}
}

// 36. Print numbers from 1 to 100, skipping numbers divisible by both 3 and 5.
console.log("36. Print numbers from 1 to 100, skipping numbers divisible by both 3 and 5.");
for (let f = 1; f <= 100; f++){
    if((f % 3 === 0) && (f % 5 === 0)){
        continue;
    } 
    console.log(f);
}

// 37. Print numbers from 1 to 20, but stop when the number is greater than 15.
console.log("37. Print numbers from 1 to 20, but stop when the number is greater than 15.");
for (let g = 1; g <= 20; g++){
    if (g > 15) {break;}
    console.log(g);
}

// 38. Print numbers from 1 to 50, skipping numbers divisible by 7.
console.log("38. Print numbers from 1 to 50, skipping numbers divisible by 7.");
for (let h = 1; h <= 50; h++){
    if (h % 7 === 0){continue;}
    console.log(h);
}

// 39. Find the first number between 1 and 100 that is divisible by both 8 and 12. Use break.
console.log("39. Find the first number between 1 and 100 that is divisible by both 8 and 12. Use break.");
for (let i = 1; i <= 100; i++){
    if ((i % 8 === 0) && (i % 12 === 0)){
        console.log(i);
        break;
    }
} // 24

// 40. Print numbers from 1 to 100, but stop after printing 25 even numbers.
console.log("40. Print numbers from 1 to 100, but stop after printing 25 even numbers.");
let count = 0;
for (let j = 1; j <= 100; j++){
    if (j % 2 === 0){
        console.log(j);
        count++;
        if (count === 25){break};
    }
}
