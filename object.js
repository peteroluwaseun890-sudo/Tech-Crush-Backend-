 let obj ={
name:"Esther" ,
Age : 25 ,
profession: "Developer",

 }
 let student ={
    name : "Ngozi Adeyemi" ,
    age :21 ,
    department : "Computer Science" ,
    isEnrolled: true, 


 }
//  Destructuring

 const {name ,age , department , isEnrolled} = student

 console.log (name)
 console.log (age)
 console.log (department)
 console.log( isEnrolled)     

 let profile ={ name : "Ada" , age : 22}
 let updatedProfile ={
    ...profile ,
    city : "Abuja"

 }
 console.log (updatedProfile)

 
