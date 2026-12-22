// 21. Print numbers from 1 to 100 that are divisible by 3.
console.log("21. Print numbers from 1 to 100 that are divisible by 3.");
for (let i = 1; i <= 100; i++){
    if (i % 3 === 0){
        console.log(i);
    }
}
// 22. Print numbers from 1 to 100 that are divisible by both 3 and 5.
console.log("22. Print numbers from 1 to 100 that are divisible by both 3 and 5.");
for (let a = 1; a <= 100; a++){
    if ((a % 3 === 0) && (a % 5 === 0)){
        console.log(a);
    }
}
// 23. Print numbers from 1 to 100 that are divisible by 5 but not by 10.
console.log("23. Print numbers from 1 to 100 that are divisible by 5 but not by 10.");
for (let b = 1; b <= 100; b++){
    if ((b % 5 === 0) && (b % 10 !== 0)){
        console.log(b);
    }
}

// 24. Count how many numbers between 1 and 100 are divisible by 7.
console.log("24. Count how many numbers between 1 and 100 are divisible by 7.");
let count = 0;
for (let c = 1; c <= 100; c++){
    if (c % 7 === 0){
        count++;
    }
}
console.log(count);

// 25. Calculate the sum of numbers between 1 and 100 that are divisible by 3.
console.log("25. Calculate the sum of numbers between 1 and 100 that are divisible by 3.");
let sum = 0;
for (let d = 1; d <= 100; d++){
    if (d % 3 === 0){
        sum += d;
    }
}
console.log(`the sum of numbers between 1 and 100: ${sum}`); // 1683

// 26. Print numbers from 1 to 50. For multiples of 3, print "Fizz" instead of the number.
console.log("26. Print numbers from 1 to 50. For multiples of 3, print 'Fizz' instead of the number.");
for (let e = 1; e <= 50; e++){
    (e % 3 === 0)? console.log("Fizz") : console.log(e);
}
// 27. Print numbers from 1 to 50. For multiples of 5, print "Buzz" instead of the number.
console.log("27. Print numbers from 1 to 50. For multiples of 5, print 'Buzz' instead of the number.");
for (let f = 1; f <= 50; f++){
    (f % 5 === 0)? console.log("Buzz") : console.log(f);
}

// 28. Print numbers from 1 to 50. For multiples of both 3 and 5, print "FizzBuzz".
console.log("28. Print numbers from 1 to 50. For multiples of both 3 and 5, print 'FizzBuzz'");
for (let g = 1; g <= 50; g++){
    ((g % 3 === 0) && (g % 5 === 0)) ? console.log("FizzBuzz") : console.log(g);
}
// 29. Find the largest number between 1 and 20 that is divisible by 4.
console.log("29. Find the largest number between 1 and 20 that is divisible by 4.");
let largest = 1;
for (let h = 1; h <= 20; h++){
    if (h % 4 === 0){
        if (h > largest){
            largest = h;
        }
    }
}
console.log("the largest number between 1 and 20:", largest); // 20

// 30. Count how many numbers between 1 and 100 are even and greater than 50.
console.log("30. Count how many numbers between 1 and 100 are even and greater than 50.");
let countEven = 0;
for (let j = 1; j <= 100; j++){
    if ((j % 2 === 0) && (j > 50)){
        countEven++;
    }
}
console.log(countEven);