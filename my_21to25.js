// Chapter # 21 to 25
// Q # 1 :
// Write a program that takes two user inputs for first and last
// name using prompt and merge them in a new variable titled
// fullName. Greet the user using his full name.

var firstname = prompt("Enter your first name");
var secondname = prompt("ENter your last name");

var fullName = firstname + secondname;
alert(fullName);

//  Q # 2 :
// Write a program to take a user input about his favorite mobile
// phone model. Find and display the length of user input in your
// browser.

var input = prompt("Enter your favourite mobile model" + "<br>");

document.write("My favourite phone is :" + input);

document.write("Length of String  :" + input.length);

//  Q # 3.
//  Write a program to find the index of letter “n” in the word
// “Pakistani” and display the result in your browser.

var nationality = "Pakistani";
var index = nationality.indexOf("n");

document.write("String : " + nationality + "<br>");
document.write("Index of 'n'is " + index);

// Q # 4 :
//  Write a program to find the last index of letter “l” in the word
// “Hello World” and display the result in your browser.

var word = "Hello World";
var index = word.lastIndexOf("l");

document.write("String : " + word + "<br>");
// document.write("Last Index of 'l'is " + index);

//Q #  5 :
//  Write a program to find the character at 3rd index in the word
// “Pakistani” and display the result in your browser.

var nationality = "Pakistani";
var index = nationality.charAt(3);

document.write("String : " + nationality + "<br>");
document.write("Character at index  3  is :" + index);

//  Q # 6
// Repeat Q1 using string concat() method.

var firstname = prompt("Enter your first name");
var secondname = prompt("ENter your last name");

var fullName = firstname.concat(" ", secondname);
alert(fullName);

//  Q # 7 :
//  Write a program to replace the “Hyder” to “Islam” in the word
// “Hyderabad” and display the result in your browser.

var city = "Hyderabad";

var newCity = city.replace("Hyder", "Islam");

document.write("First string: " + city + "<br>");
document.write("Updated string: " + newCity);

// Q # 8.
//  Write a program to replace all occurrences of “and” in the
// string with “&” and display the result in your browser. var message = “Ali and Sami are best friends. They play cricket and football together.”;

var message =
  "Ali and Sami are best friends. They play cricket and football together";

var newMsg = message.replace(/and/g, "&");

document.write("Original message: " + message + "<br><br>");
document.write("Updated message: " + newMsg);

// 9. Write a program that converts a string “472” to a number 472.
// Display the values & types in your browser.

var str = "472";
var num = Number(str);

document.write("Value : " + str + "<br><br>");
document.write("Type :" + typeof str + "<br><br>");
document.write("Value " + num + "<br><br>");
document.write("Type :" + typeof num);

//  Q #
// 10. Write a program that take a URL as user input in the
// following format: (www.facebook.com / www.yahoo.com ).
// Extract the domain name & show in your browser.

var url = prompt("Enter URL (e.g. www.facebook.com)");
var domain = url.slice(4);

document.write("URL: " + url + "<br>");
document.write("Domain name: " + domain);

// Q # 11.
//  Write a program that takes user input. Convert and show the
// input in capital letters.

var input = prompt("Enter your ttext");

var newTxt = input.toUpperCase();

document.write("lowercase " + input + "<br>");
document.write("UPPERCASE : " + newTxt);

// Q # 12.
//  Write a program that takes user input. Convert and show the
// input in small letters.

var input = prompt("Enter your text");

var newTxt = input.toLowerCase();

document.write(" Uppercae " + input + "<br>");
document.write("lowercase " + newTxt);

// Q # 13.
//  Write a program that takes user input. Convert and show the
// input in title case.
// var input = prompt("Enter any word");

var titleCase = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();

document.write("User input: " + input + "<br>");
document.write("Title case: " + titleCase);

//  Q # 14.
//  Write a program that converts the variable num to string.
// var num = 35.36 ;
// Remove the dot to display “3536” display in your browser.

var num = 35.36;

var str = num.toString();
var result = str.replace(".", "");

document.write("Original number: " + num + "<br>");
document.write("Result after removing dot: " + result);

//  Q # 15.
//  Write a program to display the value of x in your browser if a=”3”
// and b=”3”?

var a = "3";
var b = "3";

var result = a + b;
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("a + b  is " + result + "<br>");

// Q # 16.
//  Write a program to display the value of y in your browser if a=”3”
// and b=”3”?

var a = "3";
var b = "3";

var result = a - b;
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("a - b  is " + result);

// Q # 17.
//  Write a program to take user input and store username in a
// variable. If the username contains any special symbol among
// [@ . , !], prompt the user to enter a valid username. For
// character codes of [@ . , !], refer to ASCII table at the end of
// this document.

var username = prompt("Enter your good name");

var isValid = true;

for (var i = 0; i < username.length; i++) {
  var char = username.charCodeAt(i);
  if (char == 64 || char == 46 || char == 33 || char == 44) {
    isValid = false;
    break;
  }
}

if (isValid == false) {
  alert("Please enter a valid username. Special characters are not allowed.");
} else {
  alert("Username accepted " + username);
}

// Q # 18
//  You have an array
// A = [cake”, “apple pie”, “cookie”, “chips”, “patties”]
// Write a program to enable “search by user input” in an array.
// After searching, prompt the user whether the given item is
// found in the list or not.
// Note: Perform case insensitive search. Whether the user enters
// cookie, Cookie, COOKIE or coOkIE, program should inform
// about its availability. Example:

var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userinput = prompt("Enter the item that you want").toLowerCase();
var found = false;
for (var i = 0; i < A.length; i++) {
  if (userinput === A[i]) {
    alert(userinput + " is available at index " + i + "in our bakery ");
    found = true;
    break;
  }
}

if (found == false) {
  alert("We are sorry ! " + userinput + "is not available in our bakery");
}

//  Q # 19.
//  Write a program to take two input strings. Using string
// comparison, tell which string is greater than other or if they
// both are equal.

var string1 = prompt("Enter string 1");

var string2 = prompt("Enter string 2");

if (string1 === string2) {
  alert("Both are equal");
} else if (string1 > string2) {
  alert(string1 + " is greater than " + string2);
} else {
  alert(string2 + " is greater than " + string1);
}

//  Q # 20.
//  Write a program to take password as an input from user. The
// password must qualify these requirements:
// a. It should contain alphabets and numbers
// b. It should not start with a number
// c. It must at least 6 characters long
// If the password does not meet above requirements,
// prompt the user to enter a valid password.
// For character codes of a-z, A-Z & 0-9, refer to ASCII
// table at the end of this document.

var password = prompt("Enter the password ");
var alphabets = false;
var number = false;
if (password.length < 6) {
  alert("Please enter a password which is atleast 6 character long");
} else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
  alert("Password should not start with a number");
} else {
  for (var i = 0; i < password.length; i++) {
    var check = password.charCodeAt(i);

    if (check >= 48 && check <= 57) {
      number = true;
    }

    if ((check >= 65 && check <= 90) || (check >= 97 && check <= 122)) {
      alphabets = true;
    }
  }
}
if (number && alphabets) {
  alert("Password is valid");
} else {
  alert("Password is not valid");
}

//  Q # 21.
//  Write a program to convert the following string to an array
// using string split method.
// var university = “University of Karachi”;
// Display the elements of array in your browser.

var uni = "Saylani Mass IT Training";

var arr = uni.split("");

for (var i = 0; i < arr.length; i++) {
  document.write(arr[i] + "<br>");
}

// Q # 22.
//  Write a program to display the last character of a user input.

var name = prompt("Enter a string");

var last = name.charAt(name.length - 1);

document.write("User input name " + name + "<br>");
document.write("Last character of  input " + last + "<br>");

// Q # 23
// You have a string “The quick brown fox jumps over the lazy
// dog”. Write a program to count number of occurrences of word
// “the” in given string.

var str = "The quick brown fox jumps over the lazy dog";

var lower_str = str.toLowerCase();

var words_arr = lower_str.split(" ");

var count = 0;

for (var i = 0; i < words_arr.length; i++) {
  if (words_arr[i] === "the") {
    count++;
  }
}

document.write("Text : The quick brown fox jumps over the lazy dog " + "<br>");
document.write(
  "Text : The occureence of 'the' in the above string is " + count + "<br>"
);

// Q #  24.
//  Write a program to count number of vowels & consonants in
// given string
// var str = “Pakistan”;

var string = "Ehtaisham Ali ";

var string = string.toLowerCase();
var vowels = 0;
var consunants = 0;

for (var i = 0; i < string.length; i++) {
  var ch = string[i];

  if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
    vowels++;
  } else {
    consunants++;
  }
}

document.write("The number of vowels in the string is " + vowels + "<br>");
document.write("The number of consunants  in the string is " + consunants);
