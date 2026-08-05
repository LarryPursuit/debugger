// Works out what a bulk order costs, with a 10% discount on orders of 10 or more.
//
// quantity     - how many items the customer is buying
// pricePerItem - the cost of one item
//
// Example: calculateDiscountedPrice(5, 20) is 5 items at $20 each = 100
function calculateDiscountedPrice(quantity, pricePerItem) {
    // Start the running total at 0 and add to it as we count the items.
    let totalPrice = 0;

    // Loop once per item, adding that item's price to the total each time.
    // Start counting at 0, not 1: with `i < quantity`, starting at 1 would
    // run the loop one time too few and drop an item from the order.
    // (That off-by-one was the bug in this lab.)
    for (let i = 0; i < quantity; i++) {
        totalPrice += pricePerItem;
    }

    // Bulk discount: 10 items or more takes 10% off.
    // Multiplying by 0.9 keeps 90% of the price, which is the same as
    // subtracting 10% of it.
    if (quantity >= 10) {
        totalPrice *= 0.9;
    }

    // Hand the finished total back to whoever called this function.
    return totalPrice;
}

// Make the function available to other files (like the test file), which pick
// it up with: const calculateDiscountedPrice = require('./discountCalculator');
module.exports = calculateDiscountedPrice;
