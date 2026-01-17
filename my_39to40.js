// Q # 1.
// Write a switch statement with the following condition:
// If the variable age is greater than 18, output "Old enough",
// otherwise output "Too young".

// var age =Number(prompt("Enter your age"));

// switch (true) {
//   case age>18:
//     console.log("Old enough");
//     break;
//   default:
//     console.log("Too young");
// }

// Q # 2.
// Write a program to check whether the given input number is
// divisible by 3 or not by using Switch Case statements. Show a
// message “Number is not divisible by 3” or “Number is divisible
// by 3”

// var number = Number(prompt("Enter a number to check"));

// switch (true) {
//   case number % 3 === 0:
//     console.log("Number is divisible by 3");
//     break;
//   default:
//     console.log("Number is not divisible by 3");
// }

// Q # 3.
// Write a program to create a calculator for +, -, *, /, % using
// switch case statements. (number1, number2 and operator will
// be input)

// var num1 = Number(prompt("Enter your number 1"));
// var num2 = Number(prompt("Enter your number 2"));
// var operator = prompt("Enter one operator to perform calculation");

// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     console.log(result);
//     break;

//   case "-":
//     result = num1 - num2;
//     console.log(result);
//     break;

//   case "*":
//     result = num1 * num2;
//     console.log(result);
//     break;

//   case "/":
//     if (num2 === 0) {
//       console.log("Divide by 0 is not allowed");
//     }
//     result = num1 / num2;
//     console.log(result);
//     break;

//   default:
//     console.log("Invalid inputs");
// }

// 4. The getDay() method returns the weekday as a number
// between 0 and 6. (Sunday=0, Monday=1, Tuesday=2 ...).
// Use the weekday number to calculate weekday name.

// var now = new Date();
// var today = now.getDay();

// switch (today) {
//   case 0:
//     console.log("Today is Sunday");
//     break;
//   case 1:
//     console.log("Today is Monday");
//     break;
//   case 2:
//     console.log("Today is Tuesday");
//     break;
//   case 3:
//     console.log("Today is Wednesday");
//     break;
//   case 4:
//     console.log("Today is Thursday");
//     break;
//   case 5:
//     console.log("Today is Friday");
//     break;
//   case 6:
//     console.log("Today is Saturday");
//     break;

//   default:
//     console.log("Invalid day");
// }

// Q # 5.
// The getDay() method returns the weekday as a number
// between 0 and 6. (Sunday=0, Monday=1, Tuesday=2 ...).
// If today is neither Saturday (6) nor Sunday (0), write a default
// message:

// var now = new Date();
// var today = now.getDay();
// var week= ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

// var todayIs=week[today]
// switch (today) {
//   case 0:
//     console.log("Today is Sunday");
//     break;
//   case 6:
//     console.log("Today is Saturday");
//     break;

//   default:
//     console.log("Today is neither Sunday nor Saturday it's " + todayIs);
// }

// Q # 6.
// Given the following script

// function checkCar() {
// var text;
// var favCar = prompt("What is your favorite
// car?");
// switch(favCar) {
// //Add code here
// }
// document.write( text);
// }
// checkCar();

// Finish the switch statement. Add the following
// cases: BMW, Ford and Peugeot.
// Set the value of the variable text to: "German car" for BMW.
// "American car" for Ford. "French car" for Peugeot.
// Also add a default case where the text value is "Unknown car
// name".

// function checkCar() {
// var text;
// var favCar = prompt("What is your favorite car?").toLowerCase();
// switch(favCar) {

// case "bmw":
// text="German Car";
// break;

// case "ford":
// text="American Car";
// break;
// case "peugeot":
// text="French  Car";
// break;
// default:
//   text="Unknown car name";
// }
// document.write( text);
// }
// checkCar();

// 7. Fix the following switch statement:
// function checkFruit() {
// var text;
// var fruits = prompt("Enter a fruit name");
// switch(fruits) {
// case "Banana"
// text = "Banana is good!";
// case "Orange"
// text = "I am not a fan of orange.";
// case "Apple"
// text = "How you like them apples?";

// default
// text = "I have never heard of that
// fruit.";
// }
// document.write( text);
// }
// checkFruit();

// Answer after correction
// function checkFruit() {
//   var text;
//   var fruits = prompt("Enter a fruit name");
//   switch (fruits) {
//     case "Banana":
//       text = "Banana is good!";
//       break;
//     case "Orange":
//       text = "I am not a fan of orange.";
//       break;
//     case "Apple":
//       text = "How you like them apples?";
//       break;
//     default:
//       text = "I have never heard of that fruit.";
//   }
//   document.write(text);
// }
// checkFruit();

// Q # 8.
// Write a function that displays the marks range against a
// particular grade. For example, if grade is “B”, then print Marks [
// >= 60 and <70 ]

// function marks_range() {
//   var grade = prompt("Enter grade");

//   switch (grade) {
//     case "A+":
//       console.log("Marks[80>= and =<100]");
//       break;
//     case "A":
//       console.log("Marks[70>= and <80]");
//       break;
//     case "B":
//       console.log("Marks[60>= and <70]");
//       break;
//     case "C":
//       console.log("Marks[50>= and <60]");
//       break;
//     case "D":
//       console.log("Marks [40>=  and <50");
//       break;
//     case "F":
//       console.log("Marks[below 40]");
//       break;
//     default:
//       console.log("Invalid grade");
//   }
// }

// marks_range();

// Q # 9

// 9. Use a switch statement to rewrite the following JavaScript
// code. Prompt the user for the number of a month rather than
// setting it to 8:

// var month_num = Number(prompt("Enter the number of the specific month"));

// switch (month_num) {
//   case 1:
//     alert("January");
//     break;

//   case 2:
//     alert("February");
//     break;

//   case 3:
//     alert("March");
//     break;

//   case 4:
//     alert("April");
//     break;

//   case 5:
//     alert("May");
//     break;

//   case 6:
//     alert("June");
//     break;

//   case 7:
//     alert("July");
//     break;
//   case 8:
//     alert("August");
//     break;
//   case 9:
//     alert("September");
//     break;
//   case 10:
//     alert("October");
//     break;
//   case 11:
//     alert("November");
//     break;
//   case 12:
//     alert("December");
//     break;

//   default:
//     alert("Invalid Input!");
// }

// Q # 10. 
// Use a conditional (ternary) operator for this exercise:
// If the variable age is a value below 18, the value of the variable
// voteable should be "Too young",
// otherwise the value of voteable should be "Old enough".

// var age=Number(prompt("Enter your age to check elegibility for voting purpose"));

// var result=(age < 18) ? "Too young": "Old enough"
// alert(result);












