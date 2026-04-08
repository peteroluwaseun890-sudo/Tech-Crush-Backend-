// If - else Statement 
let userAge =21                 
if (userAge >= 18){
    console.log("Welcome to club 9ja")
}else{
    console.log("Sorry, you are not allowed")
}

let gender = ("non-binary")


if (gender === "female"){
    console.log("Welcome to the ladies section")
}else if (gender === "male"){
    console.log("Welcome to the gents section")
 } else if (gender === "other"){
        console.log("Welcome to the other section")
}else {
    console.log("we dont belong here")

}


let username = "Oluwaseun"
let password = "password123"

if(username === "Oluwaseun" && password === "password123"){
    console.log("login successful")
}else if(username === "Oluwaseun" || password === "password123"){
    console.log ("username or password is correct")
}else {
    console.log("login failed")
}

