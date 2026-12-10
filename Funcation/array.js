// let hobbies=new Array('running','singing','cycling')
// console.log(hobbies)

// let trafficLight=['red','yellow','green']
// console.log(trafficLight)

// let Array=['patna','mumbai','delhi','gujrat']
// console.log(Array)

// let arr=['shrushti','angle','sanjana','jiya','dhyani']
// let res=arr.join('-')
// console.log(res)


// let arr=['jalebi','kajukatli','rasmalayi']
// arr[0]='samose'
// console.log(arr)

// const score=[6,8,9,1]
// score[4]=2
// console.log(score)

// const student=['sanjana','shrushti','angle']
// for(let i=0; i<=student.length-1; i++){
//     console.log(i,"=>",student[i])
// }


// const student=['sanjana','shrushti','angle']
// let i=0
// while(i<=student.length-1){
//     console.log(i, "=>",student[i])
//     i++
// }

// let arr=[4,8,9,6,7,2]
// console.log(arr.slice(1,4))


// let num=[1,2,3,4]
// console.log(num.push(5))
// console.log(num)
// console.log(num.unshift(0))
// console.log(num)


// let arr=[4,8,9,6,7]
// arr.pop()
// arr.shift()
// console.log(arr)

// let arr=[1,2,3,4]
// arr.splice(1,2,100)   ////for remove and insert new number////
// console.log(arr)

// let mat=[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ];
// console.log(mat[1][2])


// let mat=[
//     [1,2,3,8],
//     [4,5,6,7],
    
// ];
// console.log(mat[0])


//////FOR PRINTING ELEMENTS/////

// for(let i=0; i<mat[0].length; i++){
//     console.log(mat[0][i])
// }

// for(const ele of mat[0]){
//     console.log(ele)
// }

// let mat=[
//     [1,2,3],
//     [4,5,6],
    
// ];
// mat[1][1]=100
// console.log(mat)

// let mat=[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ];
// let res=""
// for(let i=0; i<=mat.length-1; i++){
//     for(let j=0; j<=mat[0].length-1; j++){
//         res+=mat[i][j]+" "
//     }
// }
// console.log(res)


// let marks=[
//     [1,2,3,8],
//     [4,5,6,7],
//     [11,12,13]
    
// ];
// // for(const ele of mat[2]){
// //     console.log(ele)
// // }

// for(let i=0; i<marks.length; i++){
//     let studentMark=marks[i];
//     let total=studentMark[0]+ studentMark[1]+ studentMark[2]
//     let avg=total/3;
//     console.log("student"+(i+1)+"getting an average="+avg)
// }

// let highest=0;
// let lowest=100;
// arr=[50,75,88,20];
// for(const marks of arr){
//     if(marks>highest){
//         highest=marks;
//     }
//     // highest=Math.max(highest,marks)
//     if(marks<lowest){
//         lowest=marks
//     }
//     // lowest=Math.min(lowest,marks)
// }
// console.log(highest)
// console.log(lowest)



// const codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];

// for(let i=0; i<= codingGitaStudents.length-1; i++){
//     let studentName = codingGitaStudents[i][0];
//     let studentMarks = codingGitaStudents[i][1];
//     let total=0
//     for(let j=0; j<=studentMarks.length-1 ; j++){
//         // console.log(studentMarks[j])
//         total += studentMarks[j];
//     }
//     // console.log(studentName, total)
//     let avg = total/studentMarks.length;
//     console.log("Name:", studentName );
//     console.log("Marks: ", studentMarks[0], studentMarks[1], studentMarks[2]);
//     console.log("Total: ", total );
//     console.log("Avearge :", avg );
//     // console.log(studentName, studentMarks)
// }



// let arr=["python","css","js"]
// let updatedArr=arr.pop()
// console.log(arr,updatedArr)


// var list = [2, 3, 4];
// var uparr=list.reverse();
// console.log(list);
// console.log(uparr)

// const arr=[2,5,8,10]
// arr.sort(function(a,b){return a-b});
// console.log(arr)

// var subjects = ["python", "C++", "JavaScript","java"];
// var s = subjects.join(" | ");
// console.log(s); // HTML - CSS - JavaScript

// var a1=[1,2,3]
// var a2=[4,5,6]
// var a3=[7,8]
// var res=a1.concat(a2,a3)
// console.log(res)

// var nums = [5, 10, 15, 20, 25,30];
// var part = nums.slice(2);
// console.log(part,nums); 

// var arr=["Jenil", "Mahir", "Arjun"]
// arr.splice(1,1,"krishna")
// console.log(arr)

// const arr1=["sanjana","kanak","kanak"]
// let arr2=arr1
// arr2[1]="laduu"
// arr2.push("ritik")
// console.log(arr1)


// function greet(student){
//     student.name="sanjana";
// }
// const user={
//     name:"kanak"
// }
// greet(user)
// console.log(user)


// const test=function(arr){
//     arr[1]=99;
// }

// let nums=[10,20,30,40]
// test(nums)
// console.log(nums)


// let nums=[10,20,30,40]
// Object.freeze(nums)       
// nums[1]=80
// console.log(nums)


// let student={
//     name:"sanjana"
// }
// student.name="kanak"
// console.log(student)


// let student={
//     name:"sanjana"
// }
// student.name="kanak"
// console.log(student)



// 1
// const order=[
//     {
//         orderId: 1,
//         products:[
//             {name: "Laptop", price: 50000, quantity: 1},
//             {name: "Mouse", price: 500, quantity: 2},
//         ]
//     },
//     {
//         orderId: 2,
//         products: [
//             {name: "Mobile", price: 20000, quantity: 2},
//             {name: "Headphone", price: 2000, quantity: 1},
//         ]
//     }
// ]
// add=0
// for(let i=0; i<order.length; i++){
//     for(let j=0; j<order[i].products.length; j++){
//         let e=order[i].products[j]["price"]*order[i].products[j]["quantity"]
//         add+=e
       
//     }  
// }
//  console.log(add)


// const employees=[
//     { name: "Amit", department: "IT" },
//     { name: "Rahul", department: "HR" },
//     { name: "Priya", department: "IT" },
//     { name: "Neha", department: "Sales" },
//     { name: "Raj", department: "HR" },
//     { name: "Karan", department: "IT" },
// ]
// let obj={}

// for(let i=0; i<employees.length; i++){
//     if(obj[employees[i].department]==undefined){
//         obj[employees[i].department]=1
//     }
//     else{
//         obj[employees[i].department]++
//     }
// }
// console.log(obj)

// var student=[
//     {name:"meera",marks:88},
//     {name:"kabir",marks:76},
//     {name:"ananya",marks:92}
// ];
// let filteredStudent=[]
// for(let i=0; i<student.length; i++){
//     if(student[i].marks>=85){
//         filteredStudent.push(student[i])
//     }
// }
// console.log(filteredStudent)

// let sortedArr=student.sort(function(a,b){
//     // return a.marks-b.marks
//     return b.name>a.name ? -1 : 1
// });
// console.log(sortedArr)


// for handle error->syntex
// try{
    // code
// }catch(error){

// }



let a=10;
let b=0
try{
  if (b === 0) {
    throw "Cannot divide by zero";
  }
  console.log(a / b);
}
catch (error) {
  console.log("Caught:", error);
}