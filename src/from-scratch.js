// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  // TODO: Calculate and return the area of a rectangle
  /* Question 1: calculateArea
Write a function `calculateArea` that takes two parameters: a number `width` and a number `height`. 
It should return the area of a rectangle.
 */ 
const rectangleArea = width * height
return rectangleArea
};

const isEven = (number) => {
  // TODO: Return true if the number is even, false if odd
  /*
Write a function `isEven` that takes one parameter: a number.
 It should return `true` if the number is even, and `false` if the number is odd.
  */

 if (number % 2 === 0 ) {
  return true
 } else if (number % 2 !== 0 ) {
  return false
 }
};

const convertToFahrenheit = (celsius) => {
  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
/*
Write a function `convertToFahrenheit` that takes one parameter: a number `celsius`.
 It should return the temperature converted to Fahrenheit using the formula: `(celsius * 9/5) + 32`.
*/
let fahrenheit = (celsius * 9/5) + 32
return fahrenheit
};

// String & Variable Functions
const createGreeting = (name) => {
  // TODO: Return a greeting string like "Hello, [name]!"
  let greeting = "Hello, "
  return `${greeting}${name}!`
};

const getInitials = (firstName, lastName) => firstName[0] + lastName[0];
  // TODO: Return initials by taking first letter of each name
//  let initials = firstName[0] + lastName[0]



const formatPrice = (price) => {
  // TODO: Return price formatted as "$[price].00" (e.g., "$5.00")

let format = price
  return `$${format}.00`
};

// Function Logic Functions
const getLarger = (num1, num2) => {
  // TODO: Return the larger of the two numbers

  if (num1 >= num2){
    return num1
  } else if (num2 >= num1){
    return num2
  } 
};

const isValidAge = (age) => {
  // TODO: Return true if age is between 0 and 120, false otherwise

if (age >= 0 && age <= 120){
  return true
} else {
  return false
}
};

module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};
