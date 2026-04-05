function perform() {
    const inputElement = document.querySelector("#insertion-sort-input");
    if (!inputElement) {
        console.log("insertion sort input element not found");
        return;
    }

    const inputValue = inputElement.value;
    const processedInput = processInput(inputValue);
    if (!processedInput) {
        alert("Invalid input! Please enter space-separated numbers.");
        return;
    }

    insertionSort(processedInput);

    const resultElement = document.querySelector("#insertion-sort-result");
    if (!resultElement) {
        console.log("insertion sort result element not found");
        return;
    }

    resultElement.textContent = processedInput;
}

function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--; 
        }

        arr[j + 1] = key;
    }
}

function processInput(input) {
    if (!isValidInput(input)) return undefined;

    const preProcessedInput = preProcessInput(input);
    return [...preProcessedInput];
}

function isValidInput(input) {
    if (!input) return false;

    input = input.trim();
    const inputElements = input.split(" ");

    for (let element of inputElements) {
        if (!isNumber(element)) return false;
    }

    return true;
}

function preProcessInput(input) {
    input = input.trim();
    return input.split(" ").map(x => Number(x));
}

function isNumber(value) {
    return typeof value === "string" && value.trim() !== "" && !isNaN(Number(value));
}

export { perform }