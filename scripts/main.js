let value = '';

function calculate() {
	const display = document.getElementById('calculatorDisplay');

	try{
		value = eval(value);
		display.value = value;
	}
	catch(error) {
		display.value = 'Error';
	}
}

function clearDisplay() {
	const display = document.getElementById('calculatorDisplay');
	value = '';
	display.value = value;
}

function appendToDisplay(element) {
	const display = document.getElementById('calculatorDisplay');

	value += element;

	display.value = value;
}

