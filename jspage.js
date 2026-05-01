class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.clear(); // Initialize values
    }

    // Reset the display to default
    clear() {
        this.currentOperand = "0";
        this.updateDisplay();
    }

    // Append a number or operator to the string
    appendValue(value) {
        if (this.currentOperand === "0") {
            this.currentOperand = value;
        } else {
            this.currentOperand += value;
        }
        this.updateDisplay();
    }

    // Perform the calculation
    compute() {
        try {
            // Using eval for simplicity, but converting result to string
            let result = eval(this.currentOperand);
            
            // Check for division by zero or NaN
            if (!isFinite(result)) {
                throw new Error("Invalid");
            }

            this.currentOperand = result.toString();
        } catch (error) {
            this.currentOperand = "Error";
            this.updateDisplay();
            setTimeout(() => this.clear(), 1500);
            return;
        }
        this.updateDisplay();
    }

    // Update the DOM element
    updateDisplay() {
        this.displayElement.innerText = this.currentOperand;
    }
}

// --- Initialization ---

const displayElement = document.getElementById('display');
const calculator = new Calculator(displayElement);

// Select buttons
const inputButtons = document.querySelectorAll('.input, .operator');
const allClearButton = document.getElementById('allclear');
const equalsButton = document.getElementById('equals');

// Add Event Listeners using the Class Instance
inputButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendValue(button.innerText);
    });
});

allClearButton.addEventListener('click', () => {
    calculator.clear();
});

equalsButton.addEventListener('click', () => {
    calculator.compute();
});