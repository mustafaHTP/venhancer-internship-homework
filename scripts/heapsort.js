import { Algorithm } from "./algorithm.js";

export class HeapSort extends Algorithm {
    perform() {
        console.log("HeapSort running");
        // get input value
        const inputElement = document.querySelector("#heap-sort-input");
        if (!inputElement) {
            console.log("heap sort input element not found");

            return;
        }

        const inputValue = inputElement.value;
        console.log(`input value: ${inputValue}`);

        // validate && process
        const processedInput = this.#processInput(inputValue);
        if (!processedInput) {
            alert("Invalid input! Please enter space-separated numbers.");
            return;
        }
        // heap sort
        this.#heapSort(processedInput);
        // get result
        console.log(processedInput);
        // update result element
        const resultElement = document.querySelector("#heap-sort-result");
        if (!resultElement) {
            console.log("heap algo. result element not found");

            return;
        }

        resultElement.textContent = processedInput;
    }

    #heapSort(arr) {
        //? assume arr is correct
        const n = arr.length;

        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            this.#heapify(arr, n, i);
        }

        for (let i = n - 1; i >= 0; i--) {
            this.#swap(arr, 0, i);
            this.#heapify(arr, i, 0);
        }
    }

    #heapify(arr, n, i) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < n && arr[left] > arr[largest]) largest = left;
        if (right < n && arr[right] > arr[largest]) largest = right;

        if (largest !== i) {
            this.#swap(arr, i, largest);
            this.#heapify(arr, n, largest);
        }
    }

    #swap(arr, a, b) {
        const temp = arr[a];
        arr[a] = arr[b];
        arr[b] = temp;
    }

    #processInput(input) {
        // validate
        if (!this.#isValidInput(input)) return undefined;
        // if it is valid, convert to number array

        const algorithmInput = [];
        const preProcessedInput = this.#preProcessInput(input);
        for (let index = 0; index < preProcessedInput.length; index++) {
            algorithmInput.push(preProcessedInput[index]);
        }

        return algorithmInput;
    }

    #isValidInput(input) {
        if (!input) return false;
        // split and check every item is valid
        // first trim it
        input = input.trim();
        // split it and check every element is number
        const inputElements = input.split(" ");
        for (let index = 0; index < inputElements.length; index++) {
            const inputElement = inputElements[index];
            if (!this.#isNumber(inputElement)) return false;
        }

        return true;
    }

    #preProcessInput(input) {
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

    #isNumber(value) {
        return typeof value === "string" && !isNaN(Number(value)) && !isNaN(parseFloat(value));
    }
}
