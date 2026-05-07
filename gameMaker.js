let numSelection, newNumSelection;

function generateNumbers(){
    //generates numbers list
    numSelection=[];
    let j;
    while(numSelection.length<6){
        do{
            j=Math.floor(Math.random()*25);
        }
        while(numSelection.includes(j)|| j<1);
        numSelection.push(j);
    }
    numSelection.sort((a,b) => a - b);//sorts list numerically
    
    //assigns numbers to respective elements
    for(let i=0; i<numSelection.length; i++){
        numbersArray[i].textContent=numSelection[i];
    }
}
const operators = [{
    method(num1,num2){
        return num1+num2;
    }
},{
    method(num1,num2){
        return num1-num2
    }
},{
    method(num1,num2){
        return(num1*num2)
    }
},{
    method(num1,num2){
        return(num1/num2)
    }
}];



function generateTargetNumber(){
    let total, randNum1, randNum2;
    do{
        newNumSelection = numSelection.slice();
        for(let n=0; n<3; n++){ 
            do{
                let i = Math.floor(Math.random()*newNumSelection.length);
                randNum1=newNumSelection[i];
                newNumSelection.splice(i,1);
                let j = Math.floor(Math.random()*newNumSelection.length);
                randNum2 = newNumSelection[j];
                let o = Math.floor(Math.random()*4);
                total = operators[o].method(randNum1, randNum2);
                if(Number.isInteger(total) && total>0){
                    newNumSelection.splice(j,1);
                } else{
                    newNumSelection.push(randNum1);
                }
            }while(Number.isInteger(total)===false || total<1);
            newNumSelection.push(total);
        }
    } while(isTooEasy(total) || total>100 || total<50);
    targetNum.textContent = total;
}


function isTooEasy(total){
    for(let i=0; i<numSelection.length-1; i++){
        for(let j=1; j<numSelection.length; j++){
            for(let o=0; o<operators.length; o++){
                if(operators[o].method(numSelection[i], numSelection[j])==total){
                    return true
                };
            };
        };
    };
    return false;
};
    
function startGame() {
    for(let i = 0; i<numbersArray.length; i++){
        numbersArray[i].style.visibility = 'visible'
        unselectNum(numbersArray[i])
        };
    num1Element = undefined;
    num2Element = undefined;
    currLine = [];
    elementArray = [];
    line1.textContent = 'operations will appear here';
    generateNumbers(); 
    generateTargetNumber(); 
    }

window.addEventListener('DOMContentLoaded', startGame);


             // NEW GAME BUTTON

const newGameBtn = document.getElementById('new_game');
newGameBtn.addEventListener('click', ()=>{
    newGameBtn.style.visibility = 'hidden';
    setTimeout(startGame(), 1000)
})



