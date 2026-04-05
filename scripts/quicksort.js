function perform() {
    const inputElement = document.querySelector("#quick-sort-input");
    if (!inputElement) {
        console.log("quick sort input element not found");
        return;
    }

    const inputValue = inputElement.value;
    const processedInput = processInput(inputValue);
    if (!processedInput) {
        alert("Invalid input! Please enter space-separated numbers.");
        return;
    }

    quickSort(processedInput, 0, processedInput.length - 1);

    const resultElement = document.querySelector("#quick-sort-result");
    if (!resultElement) {
        console.log("quick sort result element not found");
        return;
    }

    resultElement.textContent = processedInput;
}

function quickSort(arr, low, high) {
    if (low < high) {
        const pivotIndex = partition(arr, low, high);
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(arr, i, j);
        }
    }

    swap(arr, i + 1, high);
    return i + 1;
}

function swap(arr, a, b) {
    const temp = arr[a];
    arr[a] = arr[b];
    arr[b] = temp;
}

function processInput(input) {
    if (!isValidInput(input)) return undefined;

    return preProcessInput(input);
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