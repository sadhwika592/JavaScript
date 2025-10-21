//1. occurence of character in string
const input = "entertainment";
const count = {};

for (let i of input) {
  if (count[i]) {
    count[i]++;
  } else {
    count[i] = 1;
  }
}
console.log(count);

//2. character which is repeated max no. of times
const input2 = "hello world";
let maxCount = 0;
const count2 = {};

for(let i of input2){
    if(i === " ") continue; 
        if (count2[i]) {
            count2[i] = count2[i] + 1;
        } else {
            count2[i] = 1;
}
    if(count2[i] > maxCount) {
        maxChar = i;
        maxCount = count2[i];
    }
}
console.log(maxChar.toUpperCase());

//3. Swap The case for Each Character in a string
const input3 = "Hello World";
let swap = "";

for (let i of input3) {
  if (i === i.toUpperCase()) {
    swap += i.toLowerCase();
  } else {
    swap += i.toUpperCase();
  }
}

console.log(swap);

//4.  Abbreviation for a string
const input4 = "Rabindra Nath Tagore";
const words = input4.split(" ");
let abbreviation = "";

for (let i = 0; i < words.length - 1; i++) {
  abbreviation += words[i][0].toUpperCase() + ". ";
}

abbreviation += words[words.length - 1].toLowerCase();
console.log(abbreviation);

//5. Shift the characters by the next character


//6. sequence of parantheses and validate 


//7. print all the permutations using those 3 letters


//8. number to Roman value
function toRoman(num){
    const map = [
        [1000, "M"], [900,"CM"], [500, "D"], [400, "CD"],
        [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
        [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
    ];
    
    let result = "";
    for(let [val, sym] of map) {
        while(num >= val){
            result += sym;
            num -= val;
        }
    }
    return result;
}
console.log(toRoman(9));
console.log(toRoman(2));

//9. roman to number 


//10. enter a string and display
function convertString(str){
    let result = "";
    let count = 1;

    for (let i = 0; i < str.length; i++){
        if(str[i] === str[i+1]) {
            count++;
        } else {
            result += str[i] + count;
            count = 1;
        }
    }
    return result;
}
console.log(convertString("aaabbc"));

