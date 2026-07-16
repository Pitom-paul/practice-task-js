// let price1 = 20;
// let price2 = 10;



// Take two variables price1 and price2, and compare them using all comparison operators (==, ===, !=, !==, >, <, >=, <=), printing each result with console.log.
 // ------- ( == ) -------
 // if (price1 == 18) {
 //     console.log('Tumi Pass');
    
 // }
 // else{
 //     console.log('Tumi Faill');
    
 // }

 // ------- ( === ) -------
 // if (price1 === price2) {
 //     console.log('tumi Pass');
    
 // }
 // else{
 //     console.log('Tumi Fail');
     
 // }
 
 // -------- ( != ) ---------
 // if (price2 != price1) {
 //     console.log('tumi Pass');
    
 // }
 // else{
 //     console.log('Tumi Fail');
    
 // }
 // -------- ( !== ) ---------
 // if (price2 !== price1) {
 //     console.log('tumi Pass');
    
 // }
 // else{
 //     console.log('Tumi Fail');
 // } 

 // -------- ( > < ) ---------
 // if (price1 < price2) {
 //     console.log('tumi Pass');
    
 // }
 // else{
 //     console.log('Tumi Fail'); 
 // }
 // -------- ( >= <= ) ---------
 // if (price1 >= price2) {
 //     console.log('tumi Pass');
    
 // }
 // else{
 //     console.log('Tumi Fail');
 // }

 // if (price1 <= price2) {
 //     console.log('tumi Pass');
    
 // }
 // else{
 //     console.log('Tumi Fail');
 // }
 


//  Guess the result of "5" == 5 and "5" === 5 first, then write code to verify your guess.

// let price1 = '5';
// let price2 = "5";

//  if (price1 === price2) {
//      console.log('tumi Pass');
    
//  }
//  else{
//      console.log('Tumi Fail');
//  }

// Create a variable isRaining (true/false). If it is true, print "Take an umbrella".
// let isRaining = true;
// let itsFine = false;

//  if (itsFine) {
//      console.log('Take an umbrella');
    
//  }
//  else{
//      console.log('Dont take umbrella');
//  }

// Take a variable stock. If stock is 0, print "Out of stock" (use only if, no else).
// let stock = 0;
// if (stock === 0) {
//     console.log("Out of stock");
    
// }

// Take a number variable and check whether it is positive or negative (using if-else).
// let number = 10;
// if ( number > 0 ) {
//     console.log('Positive');
    
// }
// else{
//     console.log('Negetive');
    
// }

// Take a year variable and check whether it is a leap year (hint: year % 4 === 0).
// let year = 1900;
// if (year % 4 === 0) {
//     console.log('leap year');
    
// }
// else{
//     console.log('Not a leap year');
    
// }

// Take a speed variable. If speed is greater than 80, print "Overspeeding", otherwise print "Normal speed".
// let speed = 90;
// if (speed > 80) {
//     console.log("Overspeeding");
    
// }
// else{
//     console.log("Normal speed");
    
// }

// Using age and hasTicket, print "Entry allowed" if age is above 18 AND the person has a ticket (use &&).
// let age = 17;
// let hasTicket = true;
// if (age >= 18 & hasTicket ) {
// console.log("Entry allowed");

// }
// else{
//     console.log('Not allowed');
    
// }

// Using isWeekend and isHoliday, print "No work today" if either one is true (use ||).
// let isWeekend = false;
// let isHoliday = false;
// if (isWeekend || isHoliday) {
//     console.log('No work today');
    
// }
// else{
//     console.log('Goya mara khaye kaj krte aso');
    
// }

//Build a simple login system — print "Login successful" only if both username and password are correct.
//  let userName = 'babu';
//  let passWord = '1234';
//  if ( (userName === 'Pitom') && ( passWord === '1234') ) {
//     console.log('Login Successful');
    
//  }
//  else{
//     console.log('Invaild username or password');
    
//  }

// Build a grading system using a marks variable (A+, A, B, C, F) — it must have at least 5 condition branches.
// let grade = 45;
// if ( grade >= 80 ) {
//     console.log('A+');
    
// }
// else if ( grade >= 70 ) {
//     console.log('A');
    
// }
// else if ( grade >= 60 ) {
//     console.log('B');
    
// }
// else if ( grade >= 50 ) {
//     console.log('C');
    
// }
// else if ( grade >= 40 ) {
//     console.log('D');
    
// }
// else{
//     console.log('F');
    
// }
// Using a bmi variable, determine the category — Underweight, Normal, Overweight, Obese (use if-else if).
// let bmi = 30;
// if ( bmi < 18.5 ) {
//     console.log('Underweight');
    
// }
// else if ( bmi < 24.9 ) {
//     console.log('Normal');
    
// }
// else if ( bmi < 29.9 ) {
//     console.log('Overweight');
    
// }
// else{
//     console.log('obese');
    
// }

// Using a month number (1-12), determine which season that month falls in (Winter, Summer, Monsoon, etc.).
// let month = 11;
// if ( month === 12 || month === 1 || month === 2 ) {
//     console.log('winter');
    
// }
// else if (  month === 3 || month === 4 || month === 5 ) {
//     console.log('Summer');
    
// }
// else if (  month === 6 || month === 7 || month === 8 || month === 9 ) {
//     console.log('Monsoon');
    
// }
// else if (  month === 10 || month === 11  ) {
//     console.log('Autumn');
    
// }
// Using age and hasID, use nested if-else to check whether someone is eligible to vote.
// let age = 10;
// let hasID = true;
// if ( age >= 18 ) {
//     if (hasID = true) {
//         console.log('Vote Now');
        
//     }
    
// }
// else{
//     console.log('Muri Kha');
    
// }
// Using isLoggedIn and isAdmin, build a nested condition — if logged in and admin, print "Admin Dashboard"; if logged in but not admin, print "User Dashboard"; if not logged in, print "Please Login".
// let isLoggedIn = true;
// let isAdmin = false;
// if ( isLoggedIn ) {
//         if (isAdmin) {
//             console.log('Admin DashBoard');
//         }
//         else{
//             console.log('User Dashboard');
            
//         }   
// }

// else{
//     console.log('Please Login');
    
// }
// Determine whether a number is even or odd using the ternary operator.
// let num = 30;
// num <=20 ? console.log('even') : console.log('odd');
// ;
// Using age, determine "Adult" or "Minor" using the ternary operator.
// let age = 17;
// age >= 18 ? console.log('Adult') : console.log('Minor');
// ;
//  If the price is greater than 1000, print "Expensive", otherwise "Affordable" — write this using a ternary operator.
// let price = 2000;
// price > 1000 ? console.log('expensive') : console.log('Affordable');
// ;
// Using hasPermission, use the ! operator to print "Access Denied" if permission is not granted.
// let hasPermission = false;
// if ( !hasPermission) {
//     console.log('Access Denied');
    
// }
// else{
//     console.log('Not Granted');
    
// }
// Using isOnline, use the NOT operator to print "User is offline".
// let isOnline  = false;
// if (!isOnline) {
//     console.log('User is offline');
    
// }
// Build a simple discount system: if cart total is above 1000 AND the user is a member, apply a 20% discount; if only above 1000, apply a 10% discount; otherwise, no discount — use logical operators combined with if-else if.
// let cartTotal = 900;
// let isMember = false;
// if (cartTotal > 1000 && isMember) {
//     console.log('20% discount');
    
// }
// else if (cartTotal == 1000 ) {
//     console.log('10% discount');
    
// }
// else{
//     console.log('No discount');
    
// }
// Build a simple login + role-check system that verifies username/password and shows a different message based on admin/user role — combine everything from this module (comparison, logical operators, if-else, ternary).
let userName = "Pitom";
let passWord = 1234;
 let isAdmin = true;
if (userName === "Pitom" && passWord === 1234 ) {
    console.log('Login Successful');
   
    isAdmin ? console.log('Admin') : console.log('Normal User');
    
    
}
else{
    console.log('Login Failed');
    
}

 
