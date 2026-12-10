import "./styles.css";

function fibs(num) {
    if (num < 0) return undefined;

    const arr = [0];
    if (num > 1) arr.push(1);

    for (let i = 2; i < num; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }

    return arr;
}

function fibsRec(num) {
    if (num < 0) return undefined;
    if (num <= 2) return [0, 1].slice(0, num);

    const rec = fibsRec(num - 1);

    rec.push(rec[num - 2] + rec[num - 3]);

    return rec;
}

function mergeSort(arr) {
    if (arr.length === 0) return [];
    if (arr.length === 1) return arr;

    const left = mergeSort(arr.slice(0, arr.length / 2));
    const right = mergeSort(arr.slice(arr.length / 2));
    const sorted = [];

    //loop uses index counters for both halfs
    //increments counter if item from there have been used
    //runs until one of the halfs runs out
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        sorted.push(left[i] <= right[j] ? left[i++] : right[j++]);
    }

    //concat merges remaining halfs with sorted array
    //if none remains, merges with nothing, since halfs are sliced by index counter
    //halfs are always already sorted because of recursion
    return sorted.concat(left.slice(i), right.slice(j));
}

export { fibs, fibsRec, mergeSort }