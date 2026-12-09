import { fibs, fibsRec } from './index.js'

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

