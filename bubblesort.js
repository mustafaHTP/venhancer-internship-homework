function perform() {
    // get input value
    const inputElement = document.querySelector("#bubble-sort-input");
    if (!inputElement) {
        console.log("bubble sort input element not found");

        return;
    }

    const inputValue = inputElement.value;
    console.log(`input value: ${inputValue}`);
    
    // validate && process
    const processedInput = processInput(inputValue);
    if (!processedInput) {
        alert("Invalid input! Please enter space-separated numbers.");
        return;
    }
    // buble sort
    bubbleSort(processedInput);
    // get result
    console.log(processedInput);
    // update result element
    const resultElement = document.querySelector("#bubble-sort-result");
    if (!resultElement) {
        console.log("bubble algo. result element not found");

        return;
    }

    resultElement.textContent = processedInput;
}

function bubbleSort(arr) {
    //? assume arr is correct
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr, j, j + 1);
            }
        }
    }
}

function processInput(input) {
    // validate
    if (!isValidInput(input)) return undefined;
    // if it is valid, convert to number array

    const algorithmInput = [];
    const preProcessedInput = preProcessInput(input);
    for (let index = 0; index < preProcessedInput.length; index++) {
        algorithmInput.push(preProcessedInput[index]);
    }

    return algorithmInput;
}

function isValidInput(input) {
    if (!input) return false;
    // split and check every item is valid
    // first trim it
    input = input.trim();
    // split it and check every element is number
    const inputElements = input.split(" ");
    for (let index = 0; index < inputElements.length; index++) {
        const inputElement = inputElements[index];
        if (!isNumber(inputElement)) return false;
    }

    return true;
}

function preProcessInput(input) {
    input = input.trim();
    const inputElements = input.split(" ");
    const preProcessedInput = [];
    for (let index = 0; index < inputElements.length; index++) {
        const inputElement = inputElements[index];
        const numberElement = Number(inputElement);
        preProcessedInput.push(numberElement);
    }

    return preProcessedInput;
}

function isNumber(value) {
return typeof value === "string" && !isNaN(Number(value)) && !isNaN(parseFloat(value));
}

function swap(arr, index1, index2) {
    const temp = arr[index1];
    arr[index1] = arr[index2];
    arr[index2] = temp;
}

export { perform }
