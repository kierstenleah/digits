const operationBox = document.getElementById('working-operations');

let targetNum = document.getElementById('target-number');
let numbersArray = document.getElementsByClassName('number');
let num1,num2;

// CALCULATIONS

function add(num1,num2){
    return num1 + num2;
}

function subtract(num1,num2){
    return num1 - num2;
}

function multiply(num1,num2){
    return num1 * num2;
}

function divide(num1,num2){
    return num1 / num2;
}

 for(let i=0; i<numbersArray.length; i++){
    numbersArray[i].addEventListener('click', ()=>{
        num1 = Number(numbersArray[i].textContent);
        operationBox.textContent = num1;
        numbersArray[i].style.backgroundColor='#373737';
        numbersArray[i].style.color='#FF8838';
    })
 }
