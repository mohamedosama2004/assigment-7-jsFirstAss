// !1
// let input = Number(prompt("enter your number"));
// console.log(input);
//!2
// let input = Number(prompt("enter your number"));
// const isDiviable = input % 3 === 0 && input % 4 === 0 ? "Yes" : "NO";
// console.log(isDiviable);
//!3
// let input1 = Number(prompt("enter no 1"));
// let input2 = Number(prompt("enter no 2"));
// const max =
//   input1 - input2 > 0 ? input1 : input1 - input2 < 0 ? input2 : "Equal";
// console.log(max);
//!4
// let input = Number(prompt("enter your number"));
// const sign = input > 0 ? "positive" : input === 0 ? 0 : "negative";
// console.log(sign)
//!5
// let input1 = Number(prompt("enter no 1"));
// let input2 = Number(prompt("enter no 2"));
// let input3 = Number(prompt("enter no 3"));
// let max=input1;
// let min=input1;
// if(input2>max){
//     max=input2
// }
// if(input3>max){
//     max=input3
// }
// if(input2<min){
//     min=input2
// }
// if(input3<min){
//     min=input3
// }
// console.log("max Element :"+max);
// console.log("min Element :"+min);
// !6
// let input = Number(prompt("enter your number"));
// const isEven=input%2===0?'even':'odd';
// console.log(isEven)
//!7
// let ch = prompt("Enter a char");
// const vowel = ["a", "e", "i", "o", "u"];
// let isVowel=false
// for (let i = 0; i <= vowel.length; i++) {
//     if( vowel[i] === ch )
//         {
//             isVowel=true
//             break;
//         }
//         }
// if(isVowel){
//     console.log('vowel')
// }
// else{
//     console.log('consonant')
// }

// const isVowel = vowel.includes(ch) ? "vowel" : "consonant";
// console.log(isVowel);

//!8
// let input = Number(prompt("enter your number"));
//  for(let i=1 ;i<=input;i++){
//     console.log(i)
//  }

//!9
// let input = Number(prompt("enter your number"));
// for(let i=1 ;i<=12 ;i++){
//     console.log(i*input);
// }

//!10

// let input = Number(prompt("enter your number"));
//  for(let i=1 ;i<=input; i++){
//     if(i%2===0)
//     {
//         console.log(i);
//     }
//  }

//!11
// let input1 = Number(prompt("enter no 1"));
// let input2 = Number(prompt("enter no 2"));
// console.log(input1**input2);

//!12
// let sum=0;
// let avg=0;
// for(let i=0 ;i<5;i++){
//     let input=Number(prompt(`enter num ${i+1}` ));
//     sum+=input;
// }
// avg=sum/5;
// let persent=(avg/sum)*100;

// console.log('sum equal :'+sum )
// console.log( 'persentage equal :'+persent)
// console.log('avg equal :'+avg)

//!13
// let month=Number(prompt('enter month number'))
// let days;

// switch (month) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     days = 31;
//     break;

//   case 4: case 6: case 9: case 11:
//     days = 30;
//     break;

//   case 2:
//     days = 28;
//     break;

//   default:
//     days = "Invalid month number";
// }

// console.log("Days in Month: " + days);

//!14
// let sum=0;
// for(let i=0 ;i<5;i++){
//     let input=Number(prompt(`enter num ${i+1}` ));
//     sum+=input;
// }

// const total=500
// let percentage =(sum/total)*100 ;
// let grade;
// switch(true){
//      case (percentage >= 90):
//     grade = "A";
//     break;
//   case (percentage >= 80):
//     grade = "B";
//     break;
//   case (percentage >= 70):
//     grade = "C";
//     break;
//   case (percentage >= 60):
//     grade = "D";
//     break;
//   case (percentage >= 40):
//     grade = "E";
//     break;
//   default:
//     grade = "F";
// }

// console.log("Percentage = " + percentage + "%");
// console.log("Grade = " + grade);
//! 15 => done in 13
//! 16
// let ch = prompt("Enter a character:");

// switch (ch.toLowerCase()) {
//   case "a":
//   case "e":
//   case "i":
//   case "o":
//   case "u":
//     console.log("Vowel");
//     break;

//   default:
//     console.log("Consonant");
// }

//!17
// let a = Number(prompt("enter no 1"));
// let b = Number(prompt("enter no 2"));

// switch (true) {
//   case (a > b):
//     console.log("Max = " + a);
//     break;

//   case (b > a):
//     console.log("Max = " + b);
//     break;

//   default:
//     console.log("Both are equal");
// }

//! 18
// let a=Number(prompt("enter no 1"));
// switch(true){
//     case(a%2===0):
//         console.log('even')
//     break;
//     default:
//         console.log('odd');
// }

//! 19

// let a=Number(prompt("enter no 1"));

// switch(true){
//     case(a>0):
//     console.log('positive');
//     break;
//     case(a===0):
//     console.log('equal 0')
//     break;
//     default:
//         console.log('negative')
// }

//!20
// let a = Number(prompt("Enter no 1 "));
// let b = Number(prompt("Enter no 2"));
// let operator = prompt(" operator====> (+, -, *, /, %)");

// switch (operator) {
//   case "+":
//     console.log(`${a} + ${b} = ${a + b}`);
//     break;

//   case "-":
//     console.log(`${a} - ${b} = ${a - b}`);
//     break;

//   case "*":
//     console.log(`${a} * ${b} = ${a * b}`);
//     break;

//   case "/":
//     if (b !== 0) {
//       console.log(`${a} / ${b} = ${a / b}`);
//     } else {
//       console.log(" Division by 0");
//     }
//     break;

//   case "%":
//     console.log(`${a} % ${b} = ${a % b}`);
//     break;

//   default:
//     console.log("not an operator");
// }
