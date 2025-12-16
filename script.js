const container = document.querySelector('.container');
const display = document.getElementById('display');
const buttons = document.getElementById('buttons');
const ACbtn = document.querySelector('.ACbtn');
const DELbtn = document.querySelector('.DELbtn');
buttons.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const buttonText = e.target.innerText;
        if (buttonText === 'AC') {
            display.value = '';
        } else if (buttonText === 'DEL') {
            display.value = display.value.slice(0, -1);
        } else if (buttonText === '=') {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = 'Error';
            }   
        } else {
            display.value += buttonText;
        }
    }
});