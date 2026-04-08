let item1 = "milk"
let item2 = "milo"
let item3 = "rice" 

let items = ["milk" , "milo" ,"rice" , 1 , 2 , 4 , true] 

console.log(items [0])
console.log(items.length)

// for each
let fruits =["apple" , "banana", "orange" , "grape" , "mango"] 
fruits.forEach(function(fruits){
    console.log("I eat " + fruits)
})

let names= ["Esther" ,"John", "Jane" , "Doe" , "Smith"]
names.forEach(function (names){
    console.log("TECH_CRUSH_2026_COHORT_6 " + names)

})

// map method
let scores = [90, 80, 70, 60, 50]
let newScores =scores.map( score => score + 5)
console.log(newScores)

let students =["Esther" ,"John", "Jane" , "Doe" , "Smith"]
let nameTag = students.map(tag=>{
return "TECH_CRUSH_2026_COHORT_6 " + tag

})
    console.log(nameTag)

    // filter method
    let jambScores =[200, 300, 150, 180, 280, 290, 100]
    let passed = jambScores.filter((score)=>{
        return score>= 200

})
console.log(passed)

let ages = [18, 25, 30, 15, 20, 35, 40]
let adults = ages.filter(function(age){
 return age >= 18

})

console.log(adults)

// find method
const studentsNames = ["John" ,"Ada ", "Jane" , "Doe" , "Smith" , "Bola", "John"]
const foundStudent = studentsNames.find(function(name){
    return name === "John"
})
console.log(foundStudent)

// reduce method
let cartPrices = [1500, 800, 2200, 450, 1000]
let totalPrice = cartPrices.reduce(function(total, price){
    return total + price
}, 0)
console.log(totalPrice)

// push , pop, shift , unshift

let colors = ["red" ,"blue" , "green"]
colors.push("yellow")

let lastColor =colors.pop()
console.log(colors)

console.log(lastColor)

let firstColor =colors.shift()
console.log(colors)
console.log(firstColor)

let newLength = colors.unshift("purple")
console.log(colors)
console.log(newLength)
