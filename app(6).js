

let num1= (prompt("Enter the first integer: "));
let num2 = (prompt("Enter the second integer: "));

if (isNaN(num1) || isNaN(num2)) {
    alert("Invalid input. Please enter valid integers.");
} else if (num1 === num2) {
    alert(`Both numbers are equal: ${num1} = ${num2}`);
} else {
    let larger = (num1 > num2) ? num1 : num2;
    alert(`The larger number is: ${larger}`);
}
let num = (prompt("Enter a number:"))
if(num > 0 ){
    alert(`The Number ${num} is Positive.`)
}
 else if (num < 0) {
    alert(`The number ${num} is negative.`);
} else {
    alert(`The number is zero.`);
}

function isVowel(char) {
    let vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    return vowels.includes(char);
}

let char = prompt("Enter a character: ");

if (char.length === 1) {
    let result = isVowel(char);
    alert(`'${char}' Is a vowel
 ${result}`);
} else {
    alert("Please enter a single character.");
}
let originalPassword = "Hania123.HF";
let userPassword = prompt ("Enter your Password")

if(userPassword === null || userPassword === ""){
    alert("Please enter your password");
}else if(userPassword === originalPassword){
    alert ("Correct! The password you entered matches the original password");
}else{
    alert("Incorrect password");
}

var hour = prompt("Enter the hour (in 24-hour format, e.g. 13 for 1 PM): ");

if (hour === null || hour === "") {
    alert("Please enter the hour");
} else {
    var greeting;
    var ampm;

    if (hour < 12) {
        greeting = "Good morning!";
        ampm = "AM";
    } else if (hour < 18) {
        greeting = "Good day!";
        ampm = "PM";
    } else {
        greeting = "Good evening!";
        ampm = "PM";
    }

    var hour12 = hour % 12;
    if (hour12 === 0) {
        hour12 = 12;
    }

    alert(`It's ${hour12} ${ampm}. ${greeting}`);
}



let char1 = prompt("Enter a character: ");

if (char.length === 1) {
    let ascii_val = char.charCodeAt(0);

    if (ascii_val >= !48 && ascii_val <= 57) {
        alert(`'${char}' is a number.`);
    } else if (ascii_val >= 65 && ascii_val <= 90) {
        alert(`'${char}' is an uppercase letter.`);
    } else if (ascii_val >= 97 && ascii_val <= 122) {
        alert(`'${char}' is a lowercase letter.`);
    } else {
        alert(`'${char}' is a special character.`);
    }
} else {
    alert("Please enter a single character.");}