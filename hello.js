const msgs= "  Hello, WORLD!  "
let trim = msgs.trim()
let frontTrimmedTrim = msgs.trimStart()
let endTrimmedTrim = msgs. trimEnd()


console.log(trim)
console.log(frontTrimmedTrim)
console.log(endTrimmedTrim)


let msgsName = "Hello, WORLD"
let starts = msgsName.startsWith("Hello")
let ends = msgsName.endsWith("WORLD")

console.log(starts)
console.log(ends)

let smallLetter = msgs.toLowerCase()
console.log(smallLetter)


let msgsPosition = "Hello, WORLD"
let msgsPosition_index = msgsPosition.indexOf("WORLD")
console.log(msgsPosition_index)

let text =  "Hello, WORLD"
let replacedText = text.replace("WORLD", "Nigeria")
let replacedAllText = text.replaceAll("L", "1")
console.log(replacedText)
console.log(replacedAllText)

let constString ="Hello, WORLD"
let substringString = constString.substring(3,8)
console.log(substringString)