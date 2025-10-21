let str = 'sadhwika';
let rev = str.split('').reverse().join('');
console.log(rev);

let sentence = 'This is javascript class';
let words = sentence.split(' ').reverse().join(' ');
console.log(words);

let input = 'entertzainment';
let res = "";
for(let char of input){
    if(input.indexOf(char) === input.lastIndexOf(char)){
        res += char;
    }
}
console.log(res);

let input2 = 'this is javascript class';
let title = input2.replace(/\b\w/g, text=>text.toUpperCase());
console.log(title);

let long = 'this is javascript class';
let word = long.split(' ').sort((a,b)=>b.length-a.length)[0];
console.log(word);

let acc = '12345678987';
let parse = acc.slice(0,2)+ '*'.repeat(acc.length-4)+acc.slice(acc.length-2);
console.log(parse);

