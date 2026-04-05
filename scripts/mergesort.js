function perform() {
    const inputElement = document.querySelector("#merge-sort-input");
    if (!inputElement) {
        console.log("merge sort input element not found");
        return;
    }

    const inputValue = inputElement.value;
    const processedInput = processInput(inputValue);
    if (!processedInput) {
        console.log("input not valid!");
        return;
    }

    const sorted = mergeSort(processedInput);

    const resultElement = document.querySelector("#merge-sort-result");
    if (!resultElement) {
        console.log("merge sort result element not found");
        return;
    }

    resultElement.textContent = sorted;
}

function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    return result.concat(left.slice(i), right.slice(j));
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