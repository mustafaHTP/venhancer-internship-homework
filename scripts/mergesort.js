import { Algorithm } from "./algorithm.js";

export class MergeSort extends Algorithm {
    perform() {
        console.log("MergeSort running");
        // get input value
        const inputElement = document.querySelector("#merge-sort-input");
        if (!inputElement) {
            console.log("merge sort input element not found");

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
        // merge sort
        const sorted = this.#mergeSort(processedInput);
        // get result
        console.log(sorted);
        // update result element
        const resultElement = document.querySelector("#merge-sort-result");
        if (!resultElement) {
            console.log("merge algo. result element not found");

            return;
        }

        resultElement.textContent = sorted;
    }

    #mergeSort(arr) {
        //? assume arr is correct
        if (arr.length <= 1) return arr;

        const mid = Math.floor(arr.length / 2);
        const left = this.#mergeSort(arr.slice(0, mid));
        const right = this.#mergeSort(arr.slice(mid));

        return this.#merge(left, right);
    }

    #merge(left, right) {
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
