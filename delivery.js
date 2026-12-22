// delivery.js - Software for calculating courier services
// Rules: The courier fee varies depending on the value of the purchase.

// data
const itemPrice = 22;
const itemQuantity = 3;
const distanceKm = 12;
const kmPrice = 0.2;
const isMember = true;
let delivery = 9;

// calculation - Calculates the delivery cost based on the purchase
const orderTotal = itemPrice * itemQuantity

if (isMember && orderTotal >= 150) {
  delivery = 0
} else if (isMember && orderTotal >= 50) {
  delivery = (distanceKm * kmPrice) + 4
} else if (!isMember && orderTotal >= 150) {
  delivery = (distanceKm * kmPrice)
} else if (!isMember && orderTotal >= 70) {
  delivery = (distanceKm * kmPrice) + 5
} else {
  delivery = (distanceKm * kmPrice) + 9
}

// decision
console.log(isMember ? `You are Member` : 'You are not Member');
(delivery <= 0) ? console.log('Free dalivery')
  : console.log(`Delivery price: ${delivery.toFixed(2)}`);

// result
console.log(`Your order price: ${orderTotal}\n Total price: `+ (orderTotal + delivery))

/*
console.log(`Your order price: ${orderTotal}\n Total price: `+ orderTotal + delivery)
Your order price: 246
 Total price: 2460

 During printing—specifically when processing free delivery—a "0" was added to the end of the number.
*/
