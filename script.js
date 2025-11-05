

let userInput = prompt("Enter a sentence:");
let capitalized = userInput.split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
alert(capitalized);


let wordString = "She reads like a child playing dress-up, an intern clothing herself out of her mother’s old work clothes.";
let replacedString = wordString.replaceAll(" ", "-");
document.writeln(replacedString);


let userWords = prompt("Enter a sentence:");
let abbreviated = userWords
    .split(" ")
    .map(word => word.slice(0, 3))
    .join(" ");
document.writeln(abbreviated);



// let age = prompt("Enter your age:");
// let isAdult = age > 18 ? true : false;
// alert(isAdult);


// let jsName = prompt('What is the "official" name of JavaScript?');
// if (jsName === "ECMAScript") {
//     alert("Right!");
// } else if (jsName === "ecmascript") {
//     alert("Right!");
// } else if(jsName === "ECMASCRIPT") {
//     alert("Right!");
// } else {
//     alert("Didn’t know? It is ECMAScript!");
// }



// let num = prompt("Enter a number:");
// if (num > 0) {
//     alert(1);
// } else if (num < 0) {
//     alert(-1);
// } else {
//     alert(0);
// }


// let a = prompt('Write a random number:');
// switch (a) {
//     case "0":
//         alert(0);
//         break;
//     case "1":
//         alert(1);
//         break;
//     case "2":
//         alert(2);
//         break;
//     case "3":
//         console.log(3);
//         break;
//     default:
//         alert("Your number is greater than 3, this is your number: " + a);
// }

