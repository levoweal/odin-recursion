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

export { fibs, fibsRec }