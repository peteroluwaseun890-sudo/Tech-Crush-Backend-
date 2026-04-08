// Variable for stores 
let customerName = "Oluwasegun";
let customerAge = 35
let bookTitle = "The Rich Also Cry";
let bookPrice = 5000;
let isStudent = true;
let quantity = 3;

console.log("Customer Name:", customerName);
console.log("Customer Age:", customerAge);
console.log("Book Title:", bookTitle);
console.log("Book Price:", bookPrice);
console.log("Quantity:", quantity);
console.log("Is Student:", isStudent);

// Using Arithemetic Operators(Knowing Amount in Demand)

let totalPrice = bookPrice * quantity;

console.log("Total Price:", totalPrice)

// Using Comparison Operators
let isAdult= customerAge >= 18;
let isBuyingManyBooks = quantity >3;
let isbookFiveThousand = bookPrice ===5000;

console.log("Is Adult?:", isAdult);
console.log("Buying More than 3 Books?:", isBuyingManyBooks);
console.log("Is Book Price 5000?:", isbookFiveThousand);

// Creating customer order
let customerOrder =  {
    customerName: "Oluwasegun",
    bookTitle:"The Rich Also Cry",
    quantity:15,
    totalPrice: bookPrice * quantity,
};

// console.log (customerOrder);
