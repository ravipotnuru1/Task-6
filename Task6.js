
//1. Employee Bonus Filter 

 let employees = [
    {name:"john", salary:200000},
    {name:"rahul", salary:500000},
    {name:"siva", salary:700000}
]

let emp = employees.filter((c)=>{
    return c.salary>300000
    
})
.map((c)=>{
        return " congrats" +c.name
    })
console.log(emp);


// 2. Shopping Cart Total 

let cart =[ 1200, 3400, 500, 999]

let total = cart.reduce((a,c,i,t)=>{
    return a+c
})
console.log(total);

// 3. Login Username Formatter

let user = "naveen"

let username = user.slice(0,1).toUpperCase()+ user.slice(1) 
console.log(username);

// 4. OTP Checker 

let otp = "560890"

let otpValid = otp.includes(0)

if(otpValid){
    console.log("Valid OTP");
    
}
else{
    console.log("Invalid OTP");
    
}

// 5. Food Delivery App

let Orders = ["burger", "pizza"]

Orders.push("shawarma")
Orders.pop()
console.log(Orders);


// 6. Attendece Checker 

let marks = [40, 50, 70, 80]

let passed = marks.every((c,i,t)=>{
    return c>=35
})
console.log(passed);


// 7 . VIP customer 

let customer = [
    {name:"arun", purchase:5000},
    {name:"vijay", purchase:15000},
    {name:"surya", purchase:25000}
]

let VIP = customer.find((c,i,t)=>{
    return c.purchase>10000
})
console.log(VIP.name);


// 8. Reverse Chat Message

let msg = "hello"
let arr = msg.split("")
console.log(arr.reverse());
let reverse = arr.join("")
console.log(reverse);

//9. Find index of Product // Remove Duplicate Product

let products = ["tv", " laptop", "mobile", "watch"]

console.log(products.indexOf("mobile"));

// 10. Student Rank Sort 


let marks1 = [99,45,12,67,89]

let rank = marks1.sort((L,H)=>{
    return L-H
})

console.log(rank);

// 11. Movie Search

let movies = ["Jailer", "Leo", "Vikram"]

let search = movies.every((c,i,t)=>{
    return "Leo"
})
console.log(search);


// 12 Hide Mobile Number

let num = "6383366774"

console.log(num.slice(6));

// 13. Online Exam Result 

let mark = 78

let exam = (mark>=35? "Pass": "True")
console.log(exam?  "Pass": "true");

// 14. Cab Booking Price

let price = [
    { "baseFare" : 100},
    {"extraKm": 50}
]

let totalCharge = price.reduce((a,c,i,t)=>{
    return a+Object.values(c)[0]

},0)
console.log(totalCharge);

// 15. Instagram Hashtag Generator

let tag = "web developer"
console.log(tag.replaceAll(" ","_"));

// 16. Netflix Kids Content

let movie = [
  {name:"A", age:13},
  {name:"B", age:18},
  {name:"C", age:10}
]

let kids = movie.filter((c,i,t)=>{
    return c.age<18
})
.map((c,i,t)=>{
    console.log(c.name);
    
})

// 17. E-commerce Product search

let pro = "iphohne"
console.log(pro.startsWith("i"));

// 18. Whatsapp Group Names 

let groups = ["office", "friends", "family"]

let groupNames = groups.forEach((c,i,t)=>{
    console.log(c);
    
})

// 19. Salary Highest Finder 

let sal = [20000, 50000, 70000, 10000]

let highest = sal.reduce((a,c,i,t)=>{
    return a>c? a: c
},0)

console.log(highest);

// 20. Password Security Checker 

let password = "navi@123"

if (password.length>=8){
    if(password.includes("@")){
        console.log("Strong Password");
    }
    else{
        console.error("Password must contain @");
        
    }
}else { 
    console.error("password should contain Minimum 8 characters");
    

}
