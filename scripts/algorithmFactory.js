import { BubbleSort } from "./bubblesort.js";
import { HeapSort } from "./heapsort.js";
import { InsertionSort } from "./insertionsort.js";
import { MergeSort } from "./mergesort.js";
import { QuickSort } from "./quicksort.js";

export class AlgorithmFactory{
    static create(algorithmName) {
        if (algorithmName === "bubbleSort") return new BubbleSort();
        else if (algorithmName === "insertionSort") return new InsertionSort();
        else if (algorithmName === "mergeSort") return new MergeSort();
        else if (algorithmName === "heapSort") return new HeapSort();
        else if (algorithmName === "quickSort") return new QuickSort();
        else return undefined;
    }
}
