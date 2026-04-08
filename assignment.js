let numbers = [2,4, 6, 8,10]
numbers.forEach(function(numbers){
    console.log(numbers * 2)
})

let names =["Esther", "John", "Ada", "Mike"]
names.forEach(function(names){
    console.log ("Hello " +  names)
})

const number = [ 1, 2, 3, 4, 5 ]
const squaredNumber = number.map(function(num){
    return num *num
})
console.log(squaredNumber)

const prices = [100, 200, 300]
const discountedPrices = prices.map(price => price * 0.9)
console.log(discountedPrices)

const sum = [5, 12, 8, 20, 3]
const greaterThan = sum. filter (num => num> 10)
console.log(greaterThan)

const ages = [15, 22, 17, 30, 18]
const adults = ages.filter(function(age){
 return age >= 18

})
console.log(adults)

const result = [10, 15, 20, 25, 30]
const higherThan = result. filter (num => num > 20)
console.log(higherThan)

const results = [10, 15, 20, 25, 30]
const remainingNUmbers = results. map (num => num * 2)
console.log(remainingNUmbers)