const operationBox = document.getElementById('working-operations');
const undoBtn = document.getElementById('undo');
const addBtn = document.getElementById('add');
const subtractBtn = document.getElementById('subtract');
const multiplyBtn = document.getElementById('multiply');
const divideBtn = document.getElementById('divide');
const line1 = document.getElementById('line1');

let targetNum = document.getElementById('target-number');
let numbersArray = [...document.getElementsByClassName('number')];

let string,num1Element,num2Element,operand;
let elementArray = [];
let currLine=[];
let num=[0];



                // CALCULATIONS

//listener-adding factory
function addOperandClick(operandBtn){
    operandBtn.addEventListener('click', ()=>{
    operand = document.querySelector('input[name="operand"]:checked').value;
    if(num[num.length-1]>0){
            if(operand===operandBtn.value){
                operandBtn.style.backgroundColor='#72FF4B';
            }else{
                operandBtn.style.backgroundColor='#FF8838';
            };
        switch(operand){
        case 'add':
        string = ' + ';
        break;
        case 'subtract':
        string = ' - ';
        break;
        case 'multiply':
        string = ' × ';
        break;
        case 'divide':
        string = ' ÷ ';
        break;
        default:
        string = '';
        break;
        }
    }else{
        return
    }
    
    currLine[currLine.length-1].textContent = num[num.length-1]+string;
   })
};
addOperandClick(addBtn);
addOperandClick(subtractBtn);
addOperandClick(multiplyBtn);
addOperandClick(divideBtn);


//undo button
undoBtn.addEventListener('click',()=>{
    if(num[num.length-2]>0 && num[num.length-3]>0){
       num1Element.style.visibility = 'visible';
       num2Element.style.visibility = 'visible';
       unselectNum(num1Element);
       unselectNum(num2Element);
       num2Element.textContent = num[num.length-2];
       num1Element.textContent = num[num.length-3];
       currLine[currLine.length-1].remove()
       currLine.pop();
       elementArray.splice(-2);
       num1Element = elementArray[elementArray.length-2];
       num2Element = elementArray[elementArray.length-1];
       num.splice(-3);
       
    } else if(operand===undefined){
        unselectNum(num1Element);
        currLine[currLine.length-1].remove();
        currLine.pop();
        num.pop();
        num1Element = elementArray[elementArray.length-2];
        num2Element = elementArray[elementArray.length-1];
    } else if(num[num.length-1]!=0){
        currLine[currLine.length-1].textContent=num[num.length-1];
        operand=undefined;
    }else{
       currLine[currLine.length-1].textContent='';
    };
    if(num.length>1){
        line1.style.display = 'none';
    }else{
        line1.style.display = 'block';
    }
})


//number click events
function selectNum(numElement){
    numElement.style.backgroundColor='#373737';
    numElement.style.color='#FF8838';
}

function unselectNum(numElement){
    numElement.style.backgroundColor='#FF8838';
    numElement.style.color='#373737';
    operand=undefined;
}

 for(let i=0; i<numbersArray.length; i++){
    numbersArray[i].addEventListener('click', ()=>{
        if (numbersArray[i]===num1Element){
            unselectNum(numbersArray[i]);
            currLine[currLine.length-1].textContent='';
            num.pop();
            num1Element=elementArray[elementArray.length-2];
            currLine[currLine.length-1].remove()
            currLine.pop();
        } else if(num[num.length-1]>0 && operand!=undefined){
            num.push(Number(numbersArray[i].textContent));
            num2Element = numbersArray[i];
            calculateTotal();
        } else if(num[num.length-1]>0 && operand===undefined){
            unselectNum(num1Element);
            num.pop();
            num.push(Number(numbersArray[i].textContent));
            num1Element = numbersArray[i];
            selectNum(numbersArray[i]);
            currLine[currLine.length-1].textContent = num[num.length-1];
        } else{
            num.push(Number(numbersArray[i].textContent));
            num1Element = numbersArray[i];
            currLine.push(operationBox.appendChild(document.createElement('h4')))
            currLine[currLine.length-1].textContent = num[num.length-1];
            selectNum(numbersArray[i]);
        };
        if(num.length>1){
                line1.style.display = 'none';
        }else{
                line1.style.display = 'block';
            };
        
    })
 }

//calculate total
 function calculateTotal(){
    let num1=num[num.length-2];
    let num2=num[num.length-1];
    switch (operand){
        case 'add':
            num2Element.textContent = num1+num2;
            checkTotal();
            break;
        case 'subtract':
            num2Element.textContent = num1-num2;
            checkTotal();
            break;
        case 'multiply':
            num2Element.textContent = num1*num2;
            checkTotal();
            break;
        case 'divide':
            num2Element.textContent = num1/num2;
            checkTotal();
            break;
        default:
            num2Element.textContent = 0;
            break;
        };
    
    
 }

 //checks if total is a positive integer or if user won game
function checkTotal(){
    if(num2Element.textContent<=0 || Number.isInteger(Number(num2Element.textContent))===false){
        operand=undefined;
        currLine[currLine.length-1].textContent=num[num.length-2];
        num2Element.textContent=num[num.length-1];
        num.pop();
    } else if(Number(num2Element.textContent)===Number(targetNum.textContent)){
        let operations = operationBox.querySelectorAll('h4');
        for(let i=0; i<operations.length; i++){
            operations[i].remove();
        }
        line1.textContent='Congratulations!';
        line1.style.display='block';
        num=[0];
        selectNum(num2Element);
        animate(num1Element, num2Element);
        newGameBtn.style.visibility = 'visible';
    } else{
    currLine[currLine.length-1].textContent = num[num.length-2]+string+num[num.length-1]+' = '+ num2Element.textContent;
    num.push(0);
    operand=undefined;
    unselectNum(num1Element);
    animate(num1Element, num2Element);
    elementArray.push(num1Element, num2Element);
    }
};



              // ANIMATIONS
function animate(num1, num2){
    num1.style.zIndex = '-1';
    let num1Coor = num1.getBoundingClientRect();
    let num2Coor = num2.getBoundingClientRect();
    let x = num2Coor.right-num1Coor.right;
    let y = num2Coor.top-num1Coor.top;
    const keyframes = [
        {transform: 'translateX(0px) translateY(0px)'},
        {transform: 'translateX('+x+'px) translateY('+y+'px)'}
    ]
    num1.animate(keyframes, {duration:300, iterations:1});
    setTimeout(()=>{num1.style.visibility = 'hidden'; num1.style.zIndex = '1';}, 299)
   
} 
