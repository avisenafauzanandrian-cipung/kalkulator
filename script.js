// Get elements
const angka1Input = document.getElementById('angka1');
const angka2Input = document.getElementById('angka2');
const operatorBtns = document.querySelectorAll('.operator-btn');
const resultValue = document.getElementById('resultValue');
const resultSection = document.getElementById('resultSection');
const errorMessage = document.getElementById('errorMessage');

let currentOperator = null;

// Function to validate and parse number
function parseNumber(input) {
    const trimmed = input.trim();
    if (trimmed === '') return null;
    
    const num = parseFloat(trimmed);
    if (!isNaN(num) && isFinite(num)) {
        return num;
    }
    return null;
}

// Function to show error message
function showError() {
    // Hide result value
    resultValue.style.display = 'none';
    
    // Show error message
    errorMessage.classList.add('show');
    
    // Keep result section active
    resultSection.classList.add('active');
}

// Function to hide error message
function hideError() {
    errorMessage.classList.remove('show');
    resultValue.style.display = 'block';
}

// Add event listeners to operator buttons
operatorBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Check if both inputs are empty or invalid
        const value1 = parseNumber(angka1Input.value);
        const value2 = parseNumber(angka2Input.value);
        
        if (value1 === null && value2 === null) {
            // Remove active class from all buttons
            operatorBtns.forEach(b => b.classList.remove('active'));
            
            // Show error message
            showError();
            return;
        }
        
        // Hide error message if it was shown
        hideError();
        
        // Remove active class from all buttons
        operatorBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Set current operator
        currentOperator = this.dataset.operator;
        
        // Calculate
        calculate();
    });
});

// Add event listeners to inputs
angka1Input.addEventListener('input', function() {
    hideError();
    calculate();
});

angka2Input.addEventListener('input', function() {
    hideError();
    calculate();
});

// Calculate function
function calculate() {
    const value1 = parseNumber(angka1Input.value);
    const value2 = parseNumber(angka2Input.value);
    
    if (currentOperator && (value1 !== null || value2 !== null)) {
        // Use 0 for empty inputs
        const num1 = value1 !== null ? value1 : 0;
        const num2 = value2 !== null ? value2 : 0;
        
        let result;
        
        switch(currentOperator) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                if (num2 === 0) {
                    result = 'Error';
                } else {
                    result = num1 / num2;
                }
                break;
        }
        
        // Update result
        resultValue.textContent = result;
        
        // Activate result section
        resultSection.classList.add('active');
        
        // Handle error case
        if (result === 'Error') {
            resultValue.style.color = '#dc3545';
        } else {
            resultValue.style.color = '#004080';
        }
    }
}

// Keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        if (currentOperator) {
            calculate();
        }
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        const btn = document.querySelector(`[data-operator="${e.key}"]`);
        if (btn) {
            btn.click();
        }
    } else if (e.key === 'Escape') {
        // Clear all inputs and result
        angka1Input.value = '';
        angka2Input.value = '';
        resultValue.textContent = '0';
        currentOperator = null;
        operatorBtns.forEach(btn => btn.classList.remove('active'));
        resultSection.classList.remove('active');
        hideError();
        resultValue.style.color = '#004080';
        angka1Input.focus();
    }
});

// Focus on first input when page loads
angka1Input.focus();