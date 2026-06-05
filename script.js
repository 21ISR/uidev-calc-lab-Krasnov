const buttons = document.querySelectorAll('.button');

let currentExpression = '';
let display = document.querySelector('.display');

function handleButton(button) {
    const value = button.target.textContent;
    if (value === '='){
        result = (eval(currentExpression.replaceAll("×", "*").replaceAll("÷", "/")));
        currentExpression = result;
        display.textContent = result;
    } else if (value === 'AC'){
        currentExpression = '';
        display.textContent = '0';
    } else if (value === '%'){
        
    } else {
        currentExpression += value;
        display.textContent = currentExpression;
    }
    console.log(`value = ${value}; currentExpression = ${currentExpression}`);
}

buttons.forEach((button) => {
  button.addEventListener('click', handleButton)
})