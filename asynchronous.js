//asynchronous behavior with setTimeout
console.log("Start");
setTimeout(function() {
    console.log("This message is delayed by 2 seconds");
}, 2000);


setTimeout(function() {
    console.log("This message is delayed by 1 seconds");
}, 1000);


console.log("End");
//using for loop with setTimeout
for (var i = 0; i <= 100; i++) {
console.log(i);
}