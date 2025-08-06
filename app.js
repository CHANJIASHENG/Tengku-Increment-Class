const addBtn = document.querySelector('.add');
const subBtn = document.querySelector('.sub');
const displayNumber = document.querySelector('#number');
let currentNumber = 0;

console.log(displayNumber)
displayNumber.textContent = 100;
displayNumber.textContent = currentNumber;

addBtn.addEventListener('mouseenter',()=>{
    currentNumber = currentNumber + 1;
    displayNumber.textContent = currentNumber;

    })


    subBtn.addEventListener('click',()=>{
    currentNumber --
    displayNumber.textContent = currentNumber;

    })