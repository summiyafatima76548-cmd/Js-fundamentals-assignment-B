/**
 * Function: calculateDiscount
 * -----------------------------------
 * Calculates the final price after applying:
 * 1. User type discount
 * 2. Membership discount
 * 3. Minimum price rule
 *
 * @param {number} price - Original product price
 * @param {string} userType - User category ("admin" or "user")
 * @param {boolean} isMember - Membership status
 * @returns {number|string} Final discounted price or error message
 */

function calculateDiscount(price, userType, isMember) {

    // Guard Clause:
    // Check if price is a valid positive number
    if (typeof price !== "number" || price <= 0) {
        return "Invalid price";
    }

    let finalPrice = price;

    // -----------------------------------
    // STEP 1: Apply User Type Discount
    // -----------------------------------

    // Admin users receive 50% discount
    if (userType === "admin") {
        finalPrice = finalPrice * 0.50;
    }

    // Prices greater than 1000 receive 20% discount
    else if (price > 1000) {
        finalPrice = finalPrice * 0.80;
    }

    // Prices greater than 500 receive 10% discount
    else if (price > 500) {
        finalPrice = finalPrice * 0.90;
    }

    // -----------------------------------
    // STEP 2: Membership Discount
    // -----------------------------------
    // Members receive an additional 5% discount
    if (isMember) {
        finalPrice = finalPrice * 0.95;
    }

    // -----------------------------------
    // STEP 3: Minimum Price Rule
    // -----------------------------------
    // Final price cannot be less than 1
    if (finalPrice < 1) {
        finalPrice = 1;
    }

    // -----------------------------------
    // STEP 4: Round to 2 Decimal Places
    // -----------------------------------
    return Number(finalPrice.toFixed(2));
}

/* =====================================================
   TEST CASES
===================================================== */

console.log(calculateDiscount(1200, "user", false));
// Expected Output: 960

console.log(calculateDiscount(1200, "user", true));
// Expected Output: 912

console.log(calculateDiscount(600, "admin", true));
// Expected Output: 285

console.log(calculateDiscount(-50, "user", false));
// Expected Output: "Invalid price"

console.log(calculateDiscount("abc", "user", false));
// Expected Output: "Invalid price"