// Q # 1.
//  Write a program that takes a positive integer from user &
// display the following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number

var number=Number(prompt("Enter a positive integer"));

document.write("Number "+ number +"<br>");
document.write("Round off value of the number "+ Math.round(number)+"<br>");
document.write("Floor value of the number "+ Math.floor(number)+"<br>");
document.write("Ceil value of the number "+ Math.ceil(number)+"<br>");

// Q # 2.
// Write a program that takes a negative integer from user &
// display the following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number

var number=Number(prompt("Enter a negative  integer"));

document.write("Number "+ number +"<br>");
document.write("Round off value of the negative number "+ Math.round(number)+"<br>");
document.write("Floor value of the  negative number "+ Math.floor(number)+"<br>");
document.write("Ceil value of the negative number "+ Math.ceil(number)+"<br>");

//  Q # 3.
//  Write a program that takes a positive floating point number
// from user & display the following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number

var number = Number(prompt("Enter a floating integer"));

document.write("Number " + number + "<br>");
document.write("Round off value of the number " + Math.round(number) + "<br>");
document.write("Floor value of the number " + Math.floor(number) + "<br>");
document.write("Ceil value of the number " + Math.ceil(number) + "<br>");

// Q # 4.
// Write a program that takes a negative floating point
// number from user & display the following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number

var number = Number(prompt("Enter a negative floating integer"));

document.write("Number " + number + "<br>");
document.write("Round off value of the number " + Math.round(number) + "<br>");
document.write("Floor value of the number " + Math.floor(number) + "<br>");
document.write("Ceil value of the number " + Math.ceil(number) + "<br>");

// Q # 5.
//  Write a program that displays the absolute value of a number.
// E.g. absolute value of -4 is 4 & absolute value of 5 is 5

var number = Number(prompt("Enter the number for its absolute value"));

var abs = Math.abs(number);
alert("The absolute value of " + number + " is " + abs);

// Q # 6.
// Write a program that simulates a dice using random() method
// of JS Math class. Display the value of dice in your browser.

var number = Math.floor(Math.random()*6)+1;
document.write("The random value of the dice is # "  + number);

// Q # 7.
// Write a program that simulates a coin toss using random()
// method of JS Math class. Display the value of coin in your
// browser.

var number = Math.floor(Math.random() * 2) + 1;
if (number === 2) {
  document.write(number + "<br>");
  document.write("The random coin value : Head");
} else {
  document.write(number + "<br>");
  document.write("The random coin value :Tail");
}

// Q # 8.
//  Write a program that shows a random number between 1 and
// 100 in your browser.

var number=Math.floor(Math.random()*100)+1;
alert("The randon number between 1 and 100 is "+number);

//  Q # 9.
// Write a program that asks the user about his weight. Parse the
// user input and display his weight in your browser. Possible user
// inputs can be:
// a. 50
// b. 50kgs
// c. 50.2kgs
// d. 50.2kilograms

var inp=prompt("Enter your weight");

var new_inp=parseFloat(inp);

document.write("The user weight is "+new_inp+ " kilograms");

// Q # 10.
// Write a program that stores a random secret number from 1
// to 10 in a variable. Ask the user to input a number between 1
// and 10. If the user input equals the secret number, congratulate
// the user.

var inp = Number(prompt("Enter a number b/w 1 to 10"));
var secret = Math.floor(Math.random() * 9) + 1;

if (inp === secret) {
  alert("Congratulation you guess the right number");
} else {
  alert("Try again!");
  alert("The secret number is "+secret)
}

// Q # 11.
// Write a program that displays current date and time in your
// browser.

var now=new Date();
alert(now);

// Q # 12.
// Write a program that alerts the current month in words. For
// example December.

var arrayOf_Month  = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

var now = new Date();
var month = now.getMonth();
alert("Current month : "+ arrayOf_Month[month]);

//Q #  13.
// Write a program that alerts the first 3 letters of the current
// day, for example if today is Sunday then alert will show Sun.

var now = new Date();
var day = now.getDay();

var arrayOf_Days = [];

var arrayOf_Days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

var current=arrayOf_Days[day];
current=current.slice(0,3);
alert("Current day is "+current);

// Q # 14.
// Write a program that displays a message “It’s Fun day” if its
// Saturday or Sunday today.

var now = new Date();
var day = now.getDay();

var arrayOf_Days = [];

var arrayOf_Days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

var current=arrayOf_Days[day];

if(current=== "Sunday" || current === "Saturday"){
  alert("It's Fun day");
}

// Q # 15.
// Write a program that shows the message “First fifteen days of the
// month” if the date is less than 16th of the month else shows “Last
// days of the month”.

var now = new Date();
var date = now.getDate();

if (date < 16) {
  alert("First fifteen days of the month");
} else {
  alert("Last days of the month”.");
}

// 16. Write a program that determines the minutes since midnight, Jan.
// 1, 1970 and assigns it to a variable that hasn't been declared
// beforehand. Use any variable you like to represent the Date object.

var current = new Date();

var milisec = current.getTime();

var sec = current.getTime() / 1000;

alert(
  "Current Date : " +
    current +
    "\n " +
    "Elapsed miliseconds since Jan 1,1970 " +
    milisec +
    "\n" +
    "Elapsed seconds since Jan 1,1970 " +
    sec
);

// Q # 17.
// Write a program that tests whether it's before noon and alert “Its
// AM” else “its PM”.

var current = new Date();
var hour = current.getHours();

if (hour < 12) {
  alert("Its AM");
} else {
  alert("Its PM");
}

// 18. Write a program that creates a Date object for the last day of the
// last month of 2027 and assigns it to variable named laterDate

var laterDate = new Date(2027, 0, 4);

document.write(laterDate);

// Q # 19.
// Create a date object of the starting date of this Ramadan and alert
// the number of days remaining to  1st Ramadan?

var RamadanDate = new Date(2026, 1, 18);

var today = new Date();

var diff = RamadanDate.getTime() - today.getTime();

var remainingDays = Math.floor(diff / (1000 * 60 * 60 * 24));

alert("Remaining days to Ramadan: " + remainingDays);

// Q # 20.
//  Write a program that displays in your browser the seconds that
// elapsed between the reference date and the beginning of 2026.

var now = new Date ();
var ref = new Date(2025,11,31);

var diff= now.getTime()-ref.getTime();
var diffInSec= Math.round(diff/1000);
alert("On reference date "+ now + ", " + diffInSec +" secoonds had passed since the beginning of 2026");

// Q # 21.
// Create a Date object for the current date and time. Extract the
// hours, reset the date object an hour ahead and finally display the
// date object in your browser.

var currentDate = new Date();

var currentHour = currentDate.getHours();
console.log("Current Hour: " + currentHour);

currentDate.setHours(currentHour + 1);

document.write("Date and time after 1 hour: " + currentDate);

// Q # 22.
// Write a program that creates a date object and show the date
// in an alert box that is reset to 100 years back?

var now=new Date();

var hund_years_back=new Date(now);
 hund_years_back.setFullYear(now.getFullYear()-100);

alert("Current date : "+now+ "\n"+ " 100 years back "+ hund_years_back);

// Q # 23.
// Write a program to ask the user about his age. Calculate and
// show his birth year in your browser.

var age = Number(prompt("Enter your age"));

var now = new Date();
now = now.getFullYear();

var birth = now - age;

alert("Your age is : " + age + "\n" + "Your Birth year is " + birth);

// Q # 24.
// Write a program to generate your K-Electric bill in your
// browser. All the amounts should be rounded off to 2 decimal
// places. Display the following fields:
// a. Customer Name
// b. Current Month
// c. Number of units
// d. Charges per unit
// e. Net Amount Payable (within Due Date)
// f. Late Payment Surcharge
// g. Gross Amount Payable (after Due Date)

var name="Ehtaisham Ali";
var month="January";
var no_of_units= 144;
var chg_per_unit= 20;

var total_payment=Number(no_of_units*chg_per_unit);
var late=Number(500);
var total_late=late+total_payment;

document.write("Consumer name : "+name+"<br>");
document.write("Month         : "+month+"<br>");
document.write("Number of units  : "+no_of_units+"<br>");
document.write("CHarge per unit  : "+chg_per_unit+"<br><br>");

document.write("Net amount payable within (due date ) : "+total_payment+"<br>");
document.write("Late payment surcharges : "+late+"<br>");
document.write("Gross  amount payable after (due date ) : "+ total_late);
