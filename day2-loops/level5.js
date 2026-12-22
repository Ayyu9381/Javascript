/* 
    41. Print this pattern:
        *
        **
        ***
        ****
        *****
*/
console.log("41. Print this pattern:");
for (let r1 = 1; r1 <= 5; r1++){
    let s1 = " ";
    for (let c1 = 1; c1 <= r1; c1++){
        s1 += "*";
    }
    console.log(s1);
}

/* 
    42. Print this pattern:
        *****
        ****
        ***
        **
        *
*/ 
console.log("42. Print this pattern:");
for (let r2 = 1; r2 <= 5; r2++){
    let s2 = "";
    for (let c2 = r2; c2 <= 5; c2++){
        s2 += "*";
    }
    console.log(s2);
}
/*  
    43. Print this pattern:
        1
        12
        123
        1234
        12345
*/

console.log("43. Print this pattern:");
for (let r3 = 1; r3 <= 5; r3++){
    let s3 = "";
    for (let c3 = 1; c3 <= r3; c3++){
        s3 += c3;
    }
    console.log(s3);
}


/*
    44. Print this pattern:
        1
        22
        333
        4444
        55555
*/

console.log("44. Print this pattern:");
for (let r4 = 1; r4 <= 5; r4++){
    let s4 = "";
    for(let c4 = 1; c4 <= r4; c4++){
        s4 += r4;
    }
    console.log(s4);
}

/* 
    45. Print this pattern:
    *****
    *****
    *****
    *****
    *****
*/

console.log("45. Print this pattern:");
for (let r5 = 1; r5 <= 5; r5++){
    let s5 = "";
    for(let c5 = 1; c5 <= 5; c5++){
        s5 += "*";
    }
    console.log(s5);
}

/* 
    46. Print this pattern:
          *
         **
        ***
       ****
      *****
*/

console.log("46. Print this pattern:");
for (let r6 = 1; r6 <= 5; r6++){
    let s6 = "";
    //spaces
    for (let c6 = 1; c6 <= 5 - r6;c6++){
        s6 += " ";
    }
    // starts
    for (let c16 = 1; c16 <= r6;c16++){
        s6 += "*";
    }
    console.log(s6);
}
/* 
    47. Print a multiplication table from 1 to 5 using nested loops.
*/

console.log("47. Print a multiplication table from 1 to 5 using nested loops.");

for (let r7 = 1; r7 <= 5; r7++){
    for (let c7 = 1; c7 <= 10; c7++){
        console.log(`${r7} * ${c7} = ${r7 * c7}`);
    }
    console.log("---------------")
}

/* 
    48. Print this number pattern:
        5
        54
        543
        5432
        54321
*/

console.log("48. Print this number pattern:")
for (let r8 = 1; r8 <= 5; r8++){
    let s8 = " ";
    for (let c8 = 1; c8 <= r8; c8++){
        s8 += `${5 - c8 + 1}`;
    }
    console.log(s8);
}

/* 
    49. Print this pattern:
    1
    23
    456
    78910
*/

console.log("49. Print this pattern:");
let num = 1;
for (let r9 = 1; r9 <= 4; r9++){
    let s9 = "";
    for (let c9 = 1; c9 <= r9; c9++){
        s9 += num;
        num++;
    }
    console.log(s9);
}

/* 
    50. Print this pattern:
    *
    ***
    *****
    *******
    *********
*/
console.log("50. Print this pattern:")
for (let i = 1; i <= 5; i++){
    let star = "";
    for (let j = 1; j <= (2 * i - 1); j++){
        star += "*"
    }
    console.log(star);
}
