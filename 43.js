// Promise===>Promise ek object hota hai jo future me kisi value ya error ka wada karta hai. “Abhi result nahi hai, par milega ya error aayega” 🤝
// Promise ke 3 States

// Pending – abhi complete nahi hua

// Fulfilled (Resolved) – kaam successful 

// Rejected – kaam fail 

// const mypromise = new Promise((resolve, reject) => {
//     let success=true
//     if(success){
//         resolve("kam ho gya")
//     }
//     else{
//         reject("kaam fail ho gya")
//     }
// })
// mypromise
// .then((res)=>{
//     console.log(res)
// })
// .catch((err)=>{
//     console.log(err)
// })
  

// USING SETTIMEOUT
// const mypro=new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve("kam ho gya")
//     },2000)

// })
// mypro
// .then((res)=>{
//     console.log("succes",res)
// })



    // const mypro=new Promise((resolve,reject)=>{
    //     let num=18
    //  setTimeout(()=>{
    //     if(num>=80){
    //    resolve("kam succrsfull")
    //     }else{
    //         reject("kam fail ho gya")
    //     }
    //  },2000)
    // })
    // mypro
    // .then((res)=>{
    //     console.log("good",res)
    // })
    // .catch((err)=>{
    //     console.log("bad",err)
    // })