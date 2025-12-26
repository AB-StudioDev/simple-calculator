// let operator = "";
// let firstNumber="";
// let secondNumber="";
// let isSocond=false;
// function addNum(num){
//    if(!isSocond){
//       firstNumber+=num;
//       document.getElementById("result").value=firstNumber
//    }
//    else{
//       secondNumber+=num;
//       document.getElementById("result").value=secondNumber
//    }

// }

//  function choose(signs){
// operator=signs
// isSocond = true;
//  }

// function equal(){
//     const num1 = Number(firstNumber);
//     const num2 =Number(secondNumber);

//  if(operator=='÷'&&num2===0){
//     document.getElementById("result").innerText="ERROR 0 can not be denomunator "
//     return;
//  }
//   let answer;

//  switch(operator){

//   case '+' : answer = num1+num2;
//   break;

//  case '-' : answer = num1-num2;
//  break;

//  case 'x' :answer = num1*num2
//  break;

//  case '÷' : answer = num1/num2;
//  break;

//   default:answer = "enter some number";
//   return;
//  }
// document.getElementById("result").value=answer;

// firstNumber=answer.toString();
// secondNumber="";
// isSocond=true

// }

// function remove(){
//    firstNumber=""
// secondNumber=""

let operator = "";
let firstNumber="";
let secondNumber="";
let isSocond=false;
function addNum(num){
   if(!isSocond){
      firstNumber+=num;
      document.getElementById("result").value=firstNumber
   }
   else{
      secondNumber+=num;
      document.getElementById("result").value=secondNumber
   }

}

 function choose(signs){
operator=signs
isSocond = true;
 }

function equal(){
    const num1 = Number(firstNumber);
    const num2 =Number(secondNumber);

 if(operator=='÷'&&num2===0){
    document.getElementById("result").innerText="ERROR 0 can not be denomunator "
    return;
 }
  let answer;

 switch(operator){

  case '+' : answer = num1+num2;
  break;

 case '-' : answer = num1-num2;
  break;

 case 'x' :answer = num1*num2
  break;

 case '÷' : answer = num1/num2;
  break;

  default:answer = "enter some number";
  return;
 }
document.getElementById("result").value=answer;

firstNumber=answer.toString();
secondNumber="";
isSocond=true

}

function remove(){
   firstNumber=""
secondNumber=""
operator=""
isSocond=false
document.getElementById("result").value=""
}
