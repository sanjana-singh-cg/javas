// assignment//

// 1

// arr=[28,32,25,40,18,35]
// count=0
// for(i=1; i<=arr.length; i++){
//     if(arr[i]>=30){
//     count+=1
//     }
// }
//  console.log(count)

// 2
// n=4729
// add=0
// nstr=String(n)
// for(let i=0 ; i<nstr.length ; i++){
//     add+=Number(nstr[i])
// }
// console.log(add)

// 3
// prompt=require("prompt-sync")()
// n=prompt("enter your last number: ")
// for(let i=1 ; i<=n; i++){
//     if(i%3==0 && i%5==0 && i%7!=0){
//         console.log("number is divisible by both 3 and 5 but not with 7")
//     }

// }

// prompt=require("prompt-sync")()
// n=prompt("enter your last number: ")
// for(let i=1;i<=n.length;i++){
//     if(n[i]!="aeiou"){
//         console.log(i)
//     }
// }

// let row=""
// for(let i=0 ; i<=5; i++){
//     for(let j=0; j<=i; j++){
//         row+=""+j
//         console.log(row)
//     }
// }



for (let i = 0; i < 7; i++) {
    if (i === 0 || i === 7 - 1) {
      
        console.log("* ");
    } else {
        
        let spaces = "  ".repeat(7 - 1 - i);
        console.log(spaces + "*");
    }
}