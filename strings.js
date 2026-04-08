// length of a strings 
let stringText = "This is a class on string methods"
console.log(stringText.length)


// toUpperCase and toLowerCase
let capitalLetter = stringText.toUpperCase()
console.log(capitalLetter)
let smallLetter = stringText.toLowerCase()
console.log(smallLetter)

// trim,trimStart and trimEnd
let str = "   Hello World   "
let trimmedStr = str.trim()
let frontTrimmedStr = str.trimStart()
let endTrimmedStr = str. trimEnd() //camel casing
let end_trimmed_str = str. trimEnd()  //snake casing

console.log(trimmedStr)
console.log(frontTrimmedStr)
console.log(endTrimmedStr)
console.log(end_trimmed_str)

let signupName =" Oluwaseun"
let signinName = "Oluwaseun"
if((signupName.trim()) === signinName){
  console.log("Welcome back, Oluwaseun")
}else{
    console.log("Invalid login information")
}

// indexOf and includes
let user_email = "peteroluwaseun890@gmail.com"
let email_index = user_email.indexOf("@")  // return datatypes : number
console.log(email_index)

let email_contains_at = user_email.includes("@")  // return datatypes: b
console.log(email_contains_at)


// // startwith and endswith 
let userName = "techCrush Cohort 6"
let starts = userName.startsWith("techCrush")
console.log(starts)

let ends = userName.endsWith("4")
console.log(ends)

// slice and substrings
let testString ="My name is Oluwaseun"
let slicedString = testString.slice(0, 10)
let substringString = testString.substring(0, 10)
console.log(slicedString)
console.log(substringString)

// replace and replaceAll
let text = "Oluwaseun is a techie. Oluwaseun loves coding and Oluwaseun loves teaching"
let replacedText = text.replace("Oluwaseun", "He")
let replacedAllText = text.replaceAll("Oluwaseun", "He")
console.log(replacedText)
console.log(replacedAllText)