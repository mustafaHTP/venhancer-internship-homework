import { AlgorithmRunner } from "./algorithm.js";
import { BubbleSort } from "./bubblesort.js"
import { InsertionSort } from "./insertionsort.js"
import { MergeSort } from "./mergesort.js"
import { HeapSort } from "./heapsort.js"
import { QuickSort } from "./quicksort.js"

/**
 * 1. Bubble sort
 * 2. Insertion sort
 * 3. Merge sort
 * 4. Quick sort
 * 5. Heap sort
 */
addEventListenersForButtons();
updatePageContent();

function updatePageContent() {
    generateBubbleSortHtml();
}

function addEventListenersForButtons() {
    const bubbleSortButton = document.querySelector('[data-algo-type="bubble-sort"]');
    if (!bubbleSortButton) {
        console.log("Bubble Sort Button not found on the page");

        return;
    }
    bubbleSortButton.addEventListener('click', generateBubbleSortHtml);

    const insertionSortButton = document.querySelector('[data-algo-type="insertion-sort"]');
    if (!insertionSortButton) {
        console.log("Insertion Sort Button not found on the page");

        return;
    }
    insertionSortButton.addEventListener('click', generateInsertionSortHtml);

    const mergeSortButton = document.querySelector('[data-algo-type="merge-sort"]');
    if (!mergeSortButton) {
        console.log("Merge Sort Button not found on the page");

        return;
    }
    mergeSortButton.addEventListener('click', generateMergeSortHtml);

    const quickSortButton = document.querySelector('[data-algo-type="quick-sort"]');
    if (!quickSortButton) {
        console.log("Quick Sort Button not found on the page");

        return;
    }
    quickSortButton.addEventListener('click', generateQuickSortHtml);

    const heapSortButton = document.querySelector('[data-algo-type="heap-sort"]');
    if (!heapSortButton) {
        console.log("Heap Sort Button not found on the page");

        return;
    }
    heapSortButton.addEventListener('click', generateHeapSortHtml);
}

function generateBubbleSortHtml() {
    const mainElement = getMainElement();
    if (!mainElement) {
        console.log('main element not found!');

        return;
    }

    mainElement.innerHTML = `
        <div class="content">
            <div class="header-section">Bubble Sort</div>
            <div class="input-section">
                <label for="bubble-sort-input">Algorithm Input</label>
                <input id="bubble-sort-input" type="text" aria-label="algorithm-input">
                <button id="bubble-sort-input-btn" type="button">OK</button>
            </div>
            <div class="result-section">
                <p>Result</p>
                <textarea id="bubble-sort-result" readonly></textarea>
            </div>
        </div>
    `;

    const bubbleSortInputButton = document.querySelector("#bubble-sort-input-btn");
    if (!bubbleSortInputButton) {
        console.log("Bubble Sort Input Button not found!");

        return;
    }

    bubbleSortInputButton.addEventListener("click", () => {
        const bubbleSort = new BubbleSort();
        const algorithmRunner = new AlgorithmRunner();
        algorithmRunner.run(bubbleSort);
    });
}

function generateInsertionSortHtml() {
    const mainElement = getMainElement();
    if (!mainElement) {
        console.log('main element not found!');

        return;
    }

    mainElement.innerHTML = `
        <div class="content">
            <div class="header-section">Insertion Sort</div>
            <div class="input-section">
                <label for="insertion-sort-input">Algorithm Input</label>
                <input id="insertion-sort-input" type="text" aria-label="algorithm-input">
                <button id="insertion-sort-input-btn" type="button">OK</button>
            </div>
            <div class="result-section">
                <p>Result</p>
                <textarea id="insertion-sort-result" readonly></textarea>
            </div>
        </div>
    `;

    const insertionSortInputButton = document.querySelector("#insertion-sort-input-btn");
    if (!insertionSortInputButton) {
        console.log("Insertion Sort Input Button not found!");

        return;
    }

    insertionSortInputButton.addEventListener("click", () => {
        const insertionSort = new InsertionSort();
        const algorithmRunner = new AlgorithmRunner();
        algorithmRunner.run(insertionSort);
    });
}

function generateMergeSortHtml() {
    const mainElement = getMainElement();
    if (!mainElement) {
        console.log('main element not found!');

        return;
    }

    mainElement.innerHTML = `
        <div class="content">
            <div class="header-section">Merge Sort</div>
            <div class="input-section">
                <label for="merge-sort-input">Algorithm Input</label>
                <input id="merge-sort-input" type="text" aria-label="algorithm-input">
                <button id="merge-sort-input-btn" type="button">OK</button>
            </div>
            <div class="result-section">
                <p>Result</p>
                <textarea id="merge-sort-result" readonly></textarea>
            </div>
        </div>
    `;

    const mergeSortInputButton = document.querySelector("#merge-sort-input-btn");
    if (!mergeSortInputButton) {
        console.log("Merge Sort Input Button not found!");

        return;
    }

    mergeSortInputButton.addEventListener("click", () => {
        const mergeSort = new MergeSort();
        const algorithmRunner = new AlgorithmRunner();
        algorithmRunner.run(mergeSort);
    });
}

function generateQuickSortHtml() {
    const mainElement = getMainElement();
    if (!mainElement) {
        console.log('main element not found!');

        return;
    }

    mainElement.innerHTML = `
        <div class="content">
            <div class="header-section">Quick Sort</div>
            <div class="input-section">
                <label for="quick-sort-input">Algorithm Input</label>
                <input id="quick-sort-input" type="text" aria-label="algorithm-input">
                <button id="quick-sort-input-btn" type="button">OK</button>
            </div>
            <div class="result-section">
                <p>Result</p>
                <textarea id="quick-sort-result" readonly></textarea>
            </div>
        </div>
    `;

    const quickSortInputButton = document.querySelector("#quick-sort-input-btn");
    if (!quickSortInputButton) {
        console.log("Quick Sort Input Button not found!");

        return;
    }
    quickSortInputButton.addEventListener("click", () => {
        const quickSort = new QuickSort();
        const algorithmRunner = new AlgorithmRunner();
        algorithmRunner.run(quickSort);
    });
}

function generateHeapSortHtml() {
    const mainElement = getMainElement();
    if (!mainElement) {
        console.log('main element not found!');

        return;
    }

    mainElement.innerHTML = `
        <div class="content">
            <div class="header-section">Heap Sort</div>
            <div class="input-section">
                <label for="heap-sort-input">Algorithm Input</label>
                <input id="heap-sort-input" type="text" aria-label="algorithm-input">
                <button id="heap-sort-input-btn" type="button">OK</button>
            </div>
            <div class="result-section">
                <p>Result</p>
                <textarea id="heap-sort-result" readonly></textarea>
            </div>
        </div>
    `;

    const heapSortInputButton = document.querySelector("#heap-sort-input-btn");
    if (!heapSortInputButton) {
        console.log("Heap Sort Input Button not found!");

        return;
    }

    heapSortInputButton.addEventListener("click", () => {
        const heapSort = new HeapSort();
        const algorithmRunner = new AlgorithmRunner();
        algorithmRunner.run(heapSort);
    });
}

function getMainElement() {
    return document.querySelector('.main');
}
