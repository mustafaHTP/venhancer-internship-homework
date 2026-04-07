import { Algorithm } from "./algorithm.js";

export class InsertionSort extends Algorithm {
    perform() {
        console.log("InsertionSort running");
        // get input value
        const inputElement = document.querySelector("#insertion-sort-input");
        if (!inputElement) {
            console.log("insertion sort input element not found");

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
        // insertion sort
        this.#insertionSort(processedInput);
        // get result
        console.log(processedInput);
        // update result element
        const resultElement = document.querySelector("#insertion-sort-result");
        if (!resultElement) {
            console.log("insertion algo. result element not found");

            return;
        }

        resultElement.textContent = processedInput;
    }

    #insertionSort(arr) {
        //? assume arr is correct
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

    #swap(arr, index1, index2) {
        const temp = arr[index1];
        arr[index1] = arr[index2];
        arr[index2] = temp;
    }
}
