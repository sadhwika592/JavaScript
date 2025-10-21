export function add(a,b){
    console.log(`Addition of ${a} and ${b} is ${a+b}`)
}
export function sub(a,b){
    console.log(`Subtraction of ${a} and ${b} is ${a-b}`)
}
export function mul(a,b){
    console.log(`Multiplication of ${a} and ${b} is ${a*b}`)
}

export function sayHello(name){
    console.log(`Hello ${name}`);
}
export function sayBye(name){
    console.log(`Bye ${name}`);
}

export default function greet(user_name){
    console.log(`Hi ${user_name} wassup?`);
}