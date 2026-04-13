let orderTotal = 25;
let isPremium = false;
let shippingCost;

shippingCost = (isPremium || orderTotal > 20) ? 0 : 2;

console.log(shippingCost);