/*
=====================================================
BUG 1: Shallow Copy Issue
=====================================================

Problem:
Spread operator (...) sirf top level copy karta hai.
Nested arrays/objects reference share karte hain.

Expected:
cart2 ko modify karne se cart1 change nahi hona chahiye.
*/

const cart1 = {
    items: ["JS Book", "React Book"],
    total: 150
};

// Deep copy using structuredClone()
const cart2 = structuredClone(cart1);

cart2.items.push("Node Book");

console.log("Cart 1:", cart1.items);
// ["JS Book", "React Book"]

console.log("Cart 2:", cart2.items);
// ["JS Book", "React Book", "Node Book"]



/*
=====================================================
BUG 2: Function Mutating Original Object
=====================================================

Problem:
Function original object ko modify kar rahi thi.

Expected:
Function naya object return kare aur original unchanged rahe.
*/

function applyTax(order) {

    // Create a copy instead of modifying original
    const updatedOrder = {
        ...order,
        total: order.total * 1.17
    };

    return updatedOrder;
}

const myOrder = {
    id: 1,
    total: 100
};

const taxedOrder = applyTax(myOrder);

console.log("Original Order:", myOrder.total);
// 100

console.log("Updated Order:", taxedOrder.total);
// 117



/*
=====================================================
BUG 3: Nested Config Reset Not Working
=====================================================

Problem:
Nested object reference copy ho rahi thi.

Expected:
Original config unchanged rahe.
Reset copy par apply ho.
*/

const defaultConfig = {
    theme: {
        mode: "dark",
        fontSize: 14
    }
};

function resetConfig(config) {

    // Deep clone
    const newConfig = structuredClone(config);

    newConfig.theme.mode = "light";
    newConfig.theme.fontSize = 14;

    return newConfig;
}

const appConfig = {
    theme: {
        mode: "dark",
        fontSize: 20
    }
};

const updatedConfig = resetConfig(appConfig);

console.log("Original:", appConfig.theme.mode);
// dark

console.log("Updated:", updatedConfig.theme.mode);
// light

console.log("Original Font:", appConfig.theme.fontSize);
// 20

console.log("Updated Font:", updatedConfig.theme.fontSize);
// 14