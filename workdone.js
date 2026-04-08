const str = "Nigeria is awesome"
const country = str.substring(0, 7)
console.log(country)

// Awesome

const awesome = str.substring(11)
console.log(awesome)
//  word
const isWord = str.slice(8 , 10)
console.log(isWord)
// split into arrays
const names = "John, Jane, Doe"
const nameArray = names.split(", ")
console.log(nameArray)

// join with space
const joinedNames = nameArray.join("  ")
console.log(joinedNames)

// split by "/"

const path = "/user/home/docs"
const pathArray = path.split("/")
console.log(pathArray)

// Get "home"
const home = pathArray[2] 
console.log(home)

const email = "user@example.com";

// Get username
const username = email.split("@")[0];
console.log(username)


// Check if it's a .com domain
const isCom = email.endsWith(".com");
console.log(isCom)


// Replace @ with AT
const newEmail = email.replace("@", "AT");
console.log(newEmail)
