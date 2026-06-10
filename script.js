const buttons = document.querySelectorAll('.button');

let currentExpression = '';
let display = document.querySelector('.display');

function handleButton(button) {
    const value = button.target.textContent;
    if (value === '=') {
        let result
        if (currentExpression.includes = "%") {
            console.log(typeof currentExpression);

            const numbers = currentExpression.split("%");
            result = eval(numbers[0] / 100 * numbers[1]);
        } else {
            result = (eval(display.innerHTML.replaceAll("×", "*").replaceAll("÷", "/")));
        }
        currentExpression = result;
        display.textContent = result;
    } else if (value === 'AC') {
        currentExpression = '';
        display.textContent = '0';
    } else if (value === '%') {
        result = (eval(String(currentExpression).replaceAll("×", "*").replaceAll("÷", "/")));
        currentExpression = result + "%";
        display.textContent = currentExpression;
    } else {
        currentExpression += value;
        display.textContent = currentExpression;
    }
    console.log(`value = ${value}; currentExpression = ${currentExpression}`);
}

buttons.forEach((button) => {
    button.addEventListener('click', handleButton)
})