import { Algorithm } from "./algorithm.js";

export class QuickSort extends Algorithm {
    perform() {
        console.log("QuickSort running");
        // get input value
        const inputElement = document.querySelector("#quick-sort-input");
        if (!inputElement) {
            console.log("quick sort input element not found");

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
        // quick sort
        this.#quickSort(processedInput, 0, processedInput.length - 1);
        // get result
        console.log(processedInput);
        // update result element
        const resultElement = document.querySelector("#quick-sort-result");
        if (!resultElement) {
            console.log("quick algo. result element not found");

            return;
        }

        resultElement.textContent = processedInput;
    }

    #quickSort(arr, low, high) {
        //? assume arr is correct
        if (low < high) {
            const pivotIndex = this.#partition(arr, low, high);
            this.#quickSort(arr, low, pivotIndex - 1);
            this.#quickSort(arr, pivotIndex + 1, high);
        }
    }

    #partition(arr, low, high) {
        const pivot = arr[high];
        let i = low - 1;

        for (let j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                this.#swap(arr, i, j);
            }
        }

        this.#swap(arr, i + 1, high);
        return i + 1;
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
