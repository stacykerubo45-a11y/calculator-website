const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.buttons button');

function appendToDisplay(input) {
    display.value += input;
}
function clearDisplay() {
    display.value = '';
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}