

// const person = {
//     name: "John",                    // String
//     age: 25,                         // Number
//     isStudent: true,                 // Boolean
//     hobbies: ["reading", "coding"],  // Array
//     address: {                       // Nested object
//         city: "Delhi",
//         pincode: 110001
//     },
//     greet: function() {              // Method (function)
//         return "Hello, " + this.name;
//     }
// };

// console.log(person.name);        // John
// console.log(person.hobbies[0]);  // reading
// console.log(person.address.city);// Delhi
// console.log(person.greet());     // Hello, John

// function book(name,author){
//     this.name=name
//     this.author=author
// }

// let book1=new book("wing of fire","APJ kalam")
// let book2=new book("rich dad,poor dad","robert k")
// console.log(book1,book2)


// const student={
//     name:"sanjana",
//     age:20,
//     email:"sanjanasingh@gmail.com",
//     "last name":"singh"
// }
// console.log(student.name)
// console.log(student.age)
// console.log(student["email"])
// console.log(student["last name"])



// const student={
//     name:"sanjana",
//     age:20
// }
// student.college= "SU";
// student.course= "CSE";
// student["email"]="sanjanasingh@gmail.com"
// let keyName= "behaviour"
// student[keyName]="good"
// console.log(student)

// const person={}
// person.name="sanjana"
// person.age=20;
// person.course="cse"

// console.log(person)


// const student={
//     name:"angel",
//     age:18,
// }
// student.name="angel patel"
// console.log(student)

// const person={
//     name:"ritik",
//     age:15,
    
//     isAdult:function(){
//         if(this.age>=18){
//             return true
//         }else{
//             return false
//         }
//     }
    
// }
// console.log(person.isAdult())

// const data={
//     name:"kanak",
//     age:10
// }
// for(const key in data){
//     console.log(key,"->",data[key])
// }

// const data={
//     name:"kanak",
//     age:10,
//     class:3,
//     school:"DAV"
// }
// let count=0
// for(const key in data){
//     console.log("->",data[key])
//     count++
// }
// console.log(count)


// const product={
//     name:"samsung",
//     colors:["cobalt black",
//         "ferrari red"
//     ],
//     maufacturer:{
//         name:"samsung galaxy",
//         country:"south korea"
//     }, 
//     getDetails(){
//         return this.name+" is maufacturer by "+ this.maufacturer.name
//     }
// }
// console.log(product.colors[1])
// console.log(product.maufacturer.country)
// console.log(product.getDetails())


// const product={
//     name:"apple",
//     address:{
//     city:"california",
//     pincode:564656,}

//     getDetails(){
//         return this.name+" is maufacturer by "+ this.maufacturer.name
//     }
// }
// console.log(product.colors[1])
// console.log(product.maufacturer.country)
// console.log(product.getDetails())

// const cart=[
//     {name:"samsung TV",price:3500},
//     {name:"redmi",price:25000},
//     {name:"LG fridge",price:33000}
// ]
// for(let i=0; i<=cart.length; i++){
//     console.log(cart[i].name, cart[i].price)
// }

// const student=[
//     {name:"sanjana",marks:10},
//     {name:"angel",marks:20},
//     {name:"samridhi",marks:30}
// ]
// let highest=0
// let topper=""
// for(let i=0; i<=student.length-1;i++){
//     let studentData=student[i]
//     if(studentData.marks>highest){
//         highest=studentData.marks
//         topper=studentData.name
//     }
// }
// console.log("marks->",highest)
// console.log("topper->",topper)

// const profile={
//     name:"sanjana",
//     email:"sanjana@gmail.com",
//     age:20
// }
// console.log("address" in profile)
// console.log("age" in profile)
// console.log(profile.hasOwnProperty("email"))
// let key=Object.keys(profile)
// let value=Object.values(profile)
// let entries=Object.entries(profile)
// console.log(key)
// console.log(value)
// console.log(entries)


// let institute={
//     name:"su",
//     city:"kalol",
//     pincode:382721,
//     rating:-1
// }
// let entries=Object.entries(institute)
// console.log(entries)

// let institute={
//     name:"iphone",
//     price:100000,
//     discount:10,
    
//     calculateFinalPrice:function(){
//         let finalPrice=this.price-(this.price*(this.discount/100));
//         return finalPrice
//     }
// }
// console.log(product.name+"has a final name"+product.calculateFinalPrice()+"Rs")
// let entries=Object.entries(institute)
// console.log(entries)


// var student1={
//     name:"sanjana",
//     age:20
// };
// var student2=student1;
// student2["phone number"]=343565646;
// student2.name="kanak"
// console.log(student1)

// const countries=["india","uk","england"]
// const countries1=countries
// countries1[1]="france"
// console.log(countries)


// let s1={
//     name:"sanjana"
// }
// // let s2={}
// // s2.name="kanak"
// // console.log(s1)
// let s2={...s1}
// s2.name="kanak"
// console.log(s1)