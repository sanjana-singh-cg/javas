// function isPositive(n){
//     return n>0;
// };
// console.log(isPositive(10))

// function sumOfThree(a,b,c){
//     return a+b+c;
// };
// console.log(sumOfThree(10,20,30))

// function isPositive(){
//     let age=20;
//     console.log(age)            //FUNCTIONAL SCOPE(LOCAL)//
// };
// isPositive()

// let course="javascript"
// function isPositive(){
//     console.log(course)
// };                           //GLOBAL//
// isPositive()
// console.log(course)


// function studentReport(name,m1,m2,m3){
//     let total=m1+m2+m3;
//     let avg=(total/3).toFixed(2)
//     return "The Student " +name+ " getting a total marks="+total+ " and an average " 
//     +avg;

// }
// let result=studentReport("akash",50,50,50);
// console.log(result)


// function checkPass(m1,m2,m3){
//     let total=m1+m2+m3;
//     let avg=(total/3).toFixed(2)
//     if (avg>40){
//         return "pass"
//     }else{
//         return "fail"
//     }
// }
// let result=checkPass(50,50,50);
// console.log(result)

// function checkPass(avg){
//     return avg>=40?"pass":"fail"
// }
// console.log(checkPass(70))


// function main(){

//     function helper(){
//       return "helper funcation called";
//     };
//     return helper();
// };
// console.log(main());



// function calDimention(a){
//     function area(a){
//         return a**2;
//     }
//     function parameter(a){
//         return 4*a
//     }
//     let res1=area(a)
//     let res2=parameter(a)
    
//     return `area=${res1} and parameter=${res2}`
    
// }
// console.log(calDimention(2))

// function name(){
//     let Name="sanjana";
//     console.log(Name)
// }                                    (REFERENCE ERROR)
// name()
// console.log(Name)

// if(true){
//     let name="sanjana"
//     console.log(name);              (Block)
// }
// console.log(name)

// function processSTU(name,m1,m2,m3){
//     function marks(){
//         let total=m1+m2+m3;
//         let avg=(m1+m2+m3)/3;
//         return `total=${total} \n average=${avg}`
//     } 
//     let data=find
// }

// function generateReport(name,m1,m2,m3){
//     function studentName(name){
//         return name
//     }
//     function marks(m1,m2,m3){
//         let total=m1+m2+m3;
//         return total}
//         function avgmark(m1,m2,m3){
//         let avg=((m1+m2+m3)/3).toFixed;
//         return avgmark}
//         function result(avgmark){
//         if (avg>40){
//             return "pass"
//         }else{
//             return "fail"
//         }
//     }
//     return`student name-${name}/n average-${avg}\n total-${avg}`
//     }
// }
// console.log(generateReport(sanjana,70,90,80))



            //   block scope 
            // (^)
// for(var i=1;i<=6;i++){

// }
// console.log(i)


// for(const i=0;i<=5;i++){
                                    //   (type error because value of i is changed at everytime)
// }
// console.log(i)

// function sample(){
//     let name="sanjana"
//     console.log(name)
// }
// sample()
// console.log(name)


// function loop(){
//     for(var i=0;i<=6;i++){
//         console.log(i)
//     }
//     console.log(i)
// }
// loop()
// console.log(i)        (error on this line)


// console.log(x)
// var x=5             (undefined)

// let ,const -> hoisting in tempory dead zone

// greet()   partially hoisted

// let greet=function(){
//     console.log("good evening")
// };


// let x=5
// function outer(){
//     let y=10
//     function inner(){
//         let z=15
//         console.log(x)
//         console.log(y)
//         console.log(z)
//     }
//     inner()
// }
// outer()



