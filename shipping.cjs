// Public reproduction of the observed one-line practice fix.
function originalShipping(subtotal) {
    return subtotal > 8000 ? 0 : 690;
}
function correctedShipping(subtotal) {
    return subtotal >= 8000 ? 0 : 690;
}
module.exports = { originalShipping, correctedShipping };
