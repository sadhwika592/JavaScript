let arr1 = [1,2,3,4];
let squared = arr1.map(s=>s**2);
console.log(squared);

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];
let names = users.map(nm => nm.name);
console.log(names);
//(or)
/*function names(nm){
    return nm.name;
}
let getname = users.map(names);
console.log(getname);*/

const words = ["apple", "banana", "cherry"];
let wordLength = words.map(word => word.length);
console.log(wordLength);

