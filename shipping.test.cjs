const test = require('node:test');
const assert = require('node:assert/strict');
const { originalShipping, correctedShipping } = require('./shipping.cjs');

const cases = [
    { subtotal: 7999, expected: 690, originalActual: 690 },
    { subtotal: 8000, expected: 0, originalActual: 690 },
    { subtotal: 8001, expected: 0, originalActual: 0 },
];
for (const { subtotal, expected, originalActual } of cases) {
    test(`Original behavior: ${subtotal} cents`, () => {
        assert.equal(originalShipping(subtotal), originalActual);
    });
    test(`Corrected requirement: ${subtotal} cents`, () => {
        assert.equal(correctedShipping(subtotal), expected);
    });
}
test('Original defect is observable exactly at the threshold', () => {
    assert.notEqual(originalShipping(8000), correctedShipping(8000));
});
