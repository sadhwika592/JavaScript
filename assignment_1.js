//1.reverse a string
let name = "sachin";
let result = name.split("").reverse().join("");
console.log(result);

//2.reverse words
let words = 'This is javascript class';
let result2 = words.split(" ").reverse().join(" ");
console.log(result2);

//3.first non-repeated character in a string
let str= "entertainment";
let result3 = "";     
for (let ch in str){
  if(str.indexOf(ch) === str.lastIndexOf(ch)){
    result3 = ch
    break;
  }
}
console.log(result);

//3. list of non-repeated characters
let str1 = "entertainment";
let result4 = [];
for (let ch of str) {
    if(str1.indexOf(ch) === str1.lastIndexOf(ch)){
        result4.push(ch); //storing in array    
    }
}
console.log( result4.join(",") );

//4. print string in title case
const input = 'this is javascript class'
const result5 = input.replace(/\b\w/g, letter => letter.toUpperCase());
console.log(result5);
//\b-word boundar(start of a word) , \w(first character of a word) , \W

//5. longest word in a sequence
const str3 = 'this is javascript class';
let longest = str3.split(" ").sort((a,b) => b.length - a.length)[0];
console.log(longest);

//6. print acc number, for any length
const acc_number = "12345678987";
let encapsulated = acc_number.slice(0,2) +"*".repeat(acc_number.length -4)
+acc_number.slice(-2);
console.log(encapsulated);

//7. print credit-card number
function formatCreditCard(number) {
  return number.match(/.{1,4}/g).join("-");
}
// Example:
console.log(formatCreditCard("1111222233334444"));  // 1111-2222-3333-4444
console.log(formatCreditCard("123456781234"));      // 1234-5678-1234


//8. anagram
function isanagram(word1, word2) {
  word1 = word1.toLowerCase().split("").sort().join("");
  word2 = word2.toLowerCase().split("").sort().join("");

  return word1 === word2;
}

//9. remove special character from a string
let string = "hello@#hi&"
let alphnum = string.split("").filter(char =>/[A-Za-z0-9]/.test(char)).join("");
console.log(alphnum);

//10. move all special_charcaters to the last
function movetoEnd(str4){
  let chars = str4.split("");

  let alphnums = chars.filter(char=>/[a-zA-Z0-9]/.test(char)).join("");
  let special =  chars.filter(char=>/[^a-zA-Z0-9]/.test(char)).join("");

  return alphnums+special;
}

//testing
console.log(movetoEnd("hello@#hi&"));
console.log(movetoEnd("a1$b6%*jh"));

