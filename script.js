const display = document.getElementById("display");

function appendToDisplay (input){
    display.value += input; 
}

function calculate () {
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error"
    }
}

function clearDisplay (){
    display.value = '';
}


let displayValue = "";

// Function for delete (⌫) key
function deleteLast() {
  displayValue = display.value.slice(0, -1);
   updateDisplay();
}

// Update calculator screen
function updateDisplay() {
  display.value = displayValue || 0;
}


document.addEventListener("keydown", handleKeyPress);

function handleKeyPress(event) {
  const key = event.key;

  // Numbers (0–9)
  if (!isNaN(key)) {
    appendToDisplay(key);
  }

  // Operators
  else if (["+", "-", "*", "/", "%"].includes(key)) {
    appendToDisplay(key);
  }

  // Decimal point
  else if (key === ".") {
    appendToDisplay(".");
  }

  // Enter = calculate
  else if (key === "Enter") {
    event.preventDefault(); // stop form submission
    calculate();
  }

  // Backspace = delete
  else if (key === "Backspace") {
    deleteLast();
  }

  // Escape = clear
  else if (key === "Escape") {
    clearDisplay();
  }
}