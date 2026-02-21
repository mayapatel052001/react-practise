// ASYNCHRONOUS===>Asynchronous JS allows long-running tasks to run in background without blocking the main thread.
// Asynchronous ka matlab hota hai:
// 👉 Kaam complete hone ka wait kiye bina next kaam start kar dena.
// JavaScript single-threaded hoti hai (ek time pe ek hi kaam),
// lekin async behavior ki wajah se lagta hai jaise multiple kaam ek sath ho rahe hain.

// Synchronous (Blocking)
// Ek kaam khatam → phir next kaam start

// Asynchronous (Non-blocking)
// Time lene wale kaam ko side me bhej diya jata hai.

// CALLBACKS IN SYNCHRONOUS==> A CALLBACKS IS A Function PASSED AS A ARGUMENT TO ANOTHER Function
//  function add(a,b, cb){
//     console.log(a+b)
//     cb()
//  }
//  function greet(){
//     console.log("hello")
//  }
//  add(1,2,greet)

// CALLBACKS IN ASYNCHRONOUS(setTimeout)===>

    //  console.log("say hello")

    // setTimeout((a,b)=>{
    //     console.log("say bye")
    // },4000)

    // console.log("say good bye")


// CALLBACK HELL===>Jab callback ke andar callback… andar callback… Isko bolte hain Callback Hell / Pyramid of Doom

// setTimeout(()=>{
//     console.log("getting data 1...")
//     setTimeout(()=>{
//     console.log("get data 2")
//     setTimeout(()=>{
//     console.log("getting data 3")
//     },2000)
// },2000)
// },2000)