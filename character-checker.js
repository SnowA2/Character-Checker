const input = require('readline-sync'); 
let user = input.question("Hi there! What is your name?"); 
console.log("It’s so nice to meet you, " + user + "!");
const character = user[2]
console.log("The third letter in your name is " + character + "!")
