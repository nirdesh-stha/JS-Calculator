let display=document.querySelector('#display');
let button=document.querySelectorAll('.button');
let operator=document.querySelectorAll('.operator');
let equals=document.querySelector('.equals');
let clear=document.querySelector('#clear');

let firstnum=' ';
let secondnum=' ';
let operators=' ';

button.forEach(function(button){
    button.addEventListener('click', ()=>{
        if(operators===' '){
            firstnum+= button.innerHTML;
            display.innerHTML+=button.innerHTML;
        }
        else{
            secondnum+=button.innerHTML;
            display.innerHTML+=button.innerHTML;
        }
    });
});

operator.forEach(function(operator){
    operator.addEventListener('click', ()=>{
        operators=operator.innerHTML;
        display.innerHTML+=operators;
    });
});

equals.addEventListener('click', ()=>{
    let result;
        if(operators === '+'){
            result=Number(firstnum)+Number(secondnum);
        }
        else if(operators === '-'){
            result=Number(firstnum)-Number(secondnum);
        }
        else if(operators === '*'){
            result=Number(firstnum)*Number(secondnum);
        }
        else if(operators === '/'){
            if(secondnum == 0){
                result='Math Error';
            }
            else{
                result=Number(firstnum)/Number(secondnum);
            }
        }
    display.innerHTML=result;
    setTimeout(()=>{
        display.innerHTML=' ';
        firstnum=' ';
        secondnum=' ';
        operators=' ';
    }, 2000);
});

clear.addEventListener('click', ()=>{
    firstnum=' ';
    secondnum=' ';
    operators=' ';
    display.innerHTML=' ';
});

let deleteBtn = document.querySelector('#delete');
deleteBtn.addEventListener('click', () => {
    if (operators === ' ') {
        firstnum = firstnum.slice(0, -1);
        display.innerHTML = firstnum;
    }
    else {
        secondnum = secondnum.slice(0, -1);
        display.innerHTML = firstnum + operators + secondnum;
    }
});



// let box=document.getElementById('box');
// let display=document.getElementById('display');
// let b1=document.getElementById('b1');
// let b2=document.getElementById('b2');
// let b3=document.getElementById('b3');
// let b4=document.getElementById('b4');
// let b5=document.getElementById('b5');
// let b6=document.getElementById('b6');
// let b7=document.getElementById('b7');
// let b8=document.getElementById('b8');
// let b9=document.getElementById('b9');
// let b10=document.getElementById('b10');
// let b11=document.getElementById('b11');
// let b12=document.getElementById('b12');
// let b13=document.getElementById('b13');
// let b14=document.getElementById('b14');
// let b15=document.getElementById('b15');

// b1.addEventListener('click', ()=>{
//     display.innerHTML+='1';
// });
// b2.addEventListener('click', ()=>{
//     display.innerHTML+='2';
// });
// b3.addEventListener('click', ()=>{
//     display.innerHTML+='3';
// });
// b4.addEventListener('click', ()=>{
//     display.innerHTML+='+';
// });
// b5.addEventListener('click', ()=>{
//     display.innerHTML+='4';
// });
// b6.addEventListener('click', ()=>{
//     display.innerHTML+='5';
// });
// b7.addEventListener('click', ()=>{
//     display.innerHTML+='6';
// });
// b8.addEventListener('click', ()=>{
//     display.innerHTML+='-';
// });
// b9.addEventListener('click', ()=>{
//     display.innerHTML+='7';
// });
// b10.addEventListener('click', ()=>{
//     display.innerHTML+='8';
// });
// b11.addEventListener('click', ()=>{
//     display.innerHTML+='9';
// });
// b12.addEventListener('click', ()=>{
//     display.innerHTML+='*';
// });
// b13.addEventListener('click', ()=>{
//     display.innerHTML+='.';
// });
// b14.addEventListener('click', ()=>{
//     display.innerHTML+='0';
// });
// b16.addEventListener('click', ()=>{
//     display.innerHTML+='/';
// });

// b15.addEventListener('click', ()=>{
//     let a=display.innerHTML;
//     console.log(a);
// });