function perform() {
    const inputElement = document.querySelector("#heap-sort-input");
    if (!inputElement) {
        console.log("heap sort input element not found");
        return;
    }

    const inputValue = inputElement.value;
    const processedInput = processInput(inputValue);
    if (!processedInput) {
        alert("Invalid input! Please enter space-separated numbers.");
        return;
    }

    heapSort(processedInput);

    const resultElement = document.querySelector("#heap-sort-result");
    if (!resultElement) {
        console.log("heap sort result element not found");
        return;
    }

    resultElement.textContent = processedInput;
}

function heapSort(arr) {
    const n = arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }

    for (let i = n - 1; i >= 0; i--) {
        swap(arr, 0, i);
        heapify(arr, i, 0);
    }
}

function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest !== i) {
        swap(arr, i, largest);
        heapify(arr, n, largest);
    }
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