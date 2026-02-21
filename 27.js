// function inside function

// const { useCallback } = require("react")

// const sayhello= ()=>{

//     const myfun=(num1, num2)=>{
//         return num1+num2
//     }
//      const mystring=(anystring)=>{
//         return anystring[7]
//      }
//      const isEven=(num)=>{
//         return num%2===0
//      }

//      console.log(myfun(2,6))
//      console.log(mystring("mayapatel"))
//      console.log(isEven(2))
// }
// sayhello()

// hoisting ===> it's not working on function expression nd arrow function

// console.log(saysomething())
// function saysomething(){
//     return("hello")
// }


// // lexical scpoe

// var myvar="value89"
// const lexicalscope = ()=>{
//     const fun=()=>{
//         var myvar="value23"
//         console.log("inside array", myvar)
//     }
//     const fun1=()=>{}
//     const fun2=()=>{}
//     fun()
// }
// lexicalscope()


// default parameter

// const saysomething=(a,b=0)=>{
//     return a+b
// }
// console.log(saysomething(2))


// rest parameter

// const restpara=(a,b,...c)=>{
//   console.log (`a is ${a}`)
//  console.log  (`b is ${b}`)
//    console.log(`c is`,c)

// }
// restpara(1,2,3,2,9,7)

// 2nd example of restparameter
// const add=(...num)=>{
//    total=0
//   for( let numm of num){
//     total=total+ numm
//   }
// return total
  
// }
// console.log(add(1,4,56,4,5,9))

 
// para destructure
// const person={
//  firstname:"maya",
//  age:89

// }
// function destructure({firstname,age}){
//     console.log(firstname)
//     console.log(age)

// }
// destructure(person)

// function returing function

// const myfun=()=>{
//  function myfun1(){
//     return"hello"
//  }
//  return myfun1
// }
// var ans=myfun()
// console.log(ans())


// call back function

// const myfun=(name,Callback)=>{
// console.log("hello",name)
// Callback()
// }
//    var myfun2=()=>{
//      console.log("sayhello")  
//     }
   
// myfun("maya", myfun2)


// function myfun(a,b,Callback){
//    console.log(a+b)
//    Callback()
// }
// function myfun2(){
//    console.log("hey")
// }
// myfun(2,5,myfun2)