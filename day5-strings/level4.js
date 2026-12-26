// Q31. Reverse a string using a for loop.
let s31 = "Ayyappa";
let str = '';
for (let i = s31.length-1; i >= 0; i--){
    str += s31[i];
}
console.log(str); 

let newstr = "";
for (let cur in s31){
    newstr = s31[cur] + newstr;
}
console.log(newstr); 

// Q32. Reverse a string using for...of.
let s32 = "Gayathri";
let strNew = "";
for (let cur of s32){
    strNew = cur + strNew;
}
console.log(strNew);

// Q33. Check whether a string is a palindrome. Example: "madam" → true.
let s33 = "madam"; 
let newStr = "";
for (let value of s33){
    newStr = value + newStr; 
}

if (newStr === s33){
    console.log("palindrome");
} else {
    console.log("Not palindrome");
}

// Q34. Count vowels in a string.
let vowels = "aeiou";
let s34 = "aerospace";
let count = 0;
for (let cur of s34){
    if (vowels.includes(cur)){
        count++;
    }
}
console.log(count); 

// Q35. Count consonants in a string.
let cons = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ";
let s35 = "ayyappa";
let total = 0;
for (let cur of s35){
    if (cons.includes(cur)){
        total++;
    }
}
console.log(total);

// Q36. Count the number of words in a sentence.
let s36 = "I love JavaScript";
console.log(s36.split(" ").length);

// Q37. Remove all spaces from a string using replaceAll().
let s37 = "Ayyappa Gayathri Aryan";
console.log(s37.replaceAll(" ",""));

// Q38. Find the frequency of a particular character in a string.
let s38 = "ayyappaa";
let char = "a"; 
let cot = 0;
for (let cur of s38){
    if (char === cur){
        cot++;
    }
}
console.log(cot);

// Q39. Find the first character that appears only once in a string.
let s39 = "ayyappae";
let n = "";
for (let cur of s39){
    let c = 0;
    for (let check of s39){
        if (cur === check){
            c++;
        }
    }

    if (c === 1){
        n = n + cur;
    }
}
console.log(n);

// Q40. Check whether two strings are anagrams. Example: "listen" and "silent" → true.

function anagrams(str1, str2){
     if (str1.length !== str2.length) {
        return false;
    }
    for (let char of str1){
        let count1 = 0;
        let count2 = 0;
        for (let cur of str1){
            if (cur === char){
                count1++;
            }
        }
        for (let cur of str2){
            if (cur === char){
                count2++;
            }
        }
        if (count1 !== count2) {
            return false;
        }
    }
        return true;
}

console.log(anagrams("Ayyappa", "Appayya")); 

function anagrams(str1, str2) {

    let a = str1.toLowerCase().split("").sort().join("");
    let b = str2.toLowerCase().split("").sort().join("");

    return a === b;
}

console.log(anagrams("Ayyappa", "Appayya")); // true
console.log(anagrams("listen", "silent"));   // true
console.log(anagrams("hello", "world"));     // false

let int = "My name is Ayyappa";
let ne = int.split(" ");
let arr = []; 
for (let cur of ne){
    let n1 = "";
    for (let value of cur){
        n1 = value + n1;
    }
    arr.push(n1);
}

console.log(arr.join(" "));
console.log(int);