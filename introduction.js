console.log("Welcome to the Introduction Module");
console.log("Myself Thejas");
console.log("I am learning Frontend Development at Xworkz");
console.log("This is my first JavaScript file.");

var num = 67;
console.log(num);

var greeting = "Hello, World!";
console.log(greeting);

var isLearning = true;
console.log(isLearning);

var a;
console.log(a); // undefined variable

var b = null;
console.log(b); // null variable

var a = 10;

console.log(typeof a);        // number

var name = "Thejas";
console.log(typeof name);     // string

var isStudent = true;
console.log(typeof isStudent); // boolean

var b = 1n;
console.log(typeof b);       // bigint

var sym = Symbol("id");
console.log(typeof sym);     // symbol

var abc=[1,2,3,false,"Thejas"];
console.log(typeof abc);     // object

var abc=[1,2,3,false,"Thejas"];
console.log(typeof abc[4]);  // string

var abc=[1,2,3,false,"Thejas"];
console.log(typeof abc[3]);  // boolean

var person = {name: "Thejas", age: 22};
console.log(typeof person);   // object

var person = {name: "Thejas", age: 22};
console.log(typeof person.name); // string

//function declaration

function printMessage() {
    console.log("This is a function in JavaScript.");
}
console.log("typeof printMessage: ");
printMessage();
console.log(typeof printMessage); // function


//console.log(price); // undefined due to hoisting
//let price = 100;

//functional and block scope with let and const
let x = 10;
 function scope(){
    if(true){
    let x = "trdyfg"; // block scope
 }
 console.log(x); // 10
}
scope();





