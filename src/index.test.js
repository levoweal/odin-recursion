import { fibs, fibsRec, mergeSort } from './index.js'

for (let func of [fibs, fibsRec]) {
    describe(`testing ${func.name}`, () => {
        it('normal input', () => {
            expect(func(8)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13]);
        });
        it('small input', () => {
            expect(func(1)).toStrictEqual([0]);
        });
        it('negative input guard', () => {
            expect(func(-1)).toBe(undefined);
        })
    })
}

describe('testing merge sort', () => {
    it('empty input', () => {
        expect(mergeSort([])).toStrictEqual([]);
    });
    it('single item', () => {
        expect(mergeSort([73])).toStrictEqual([73]);
    });
    it('already sorted', () => {
        expect(mergeSort([1, 2, 3, 4, 5])).toStrictEqual([1, 2, 3, 4, 5]);
    });
    it('small numbers', () => {
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
    it('bigger numbers', () => {
        expect(mergeSort([105, 79, 100, 110])).toStrictEqual([79, 100, 105, 110]);
    });
})

