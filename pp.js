// function dealy(num){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//          console.log("numer is :",num)
//          resolve(num)
//         },1000)
//     })
// }
 
// async function mypro() {
//   const a = await dealy (1)
//    const b = await dealy (2)
//    const c =  await dealy (3)

//    console.log("all done :",a,b,c)
    
// }
// mypro()

// function checkage(age){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{

//             if(age>=18){
//             resolve("Adult")
//         }
//         else{
//             reject("not adult")
//         }
//         },2000)
//     })
// }
//  async function mypro(){
//     try{
//        const result = await checkage(45)
//        console.log(result)
//        console.log("good")
//     }catch(error){
//      console.log(error,"error"); 
//     }
//  }
//  mypro()

// function A(){
//    return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             console.log("A done")
//             resolve()
//         },2000)
//     })
// }

// function B(){
//  return  new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             reject("b reject")
//         },3000)
//     })
// }

// function C(){
//  return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             console.log("C done")
//             resolve()
//         },2000)
//     })
// }



// async function res(){
// try{
//  await   Promise.all([A(),B(),C()])
//     console.log("all done")
// }
// catch(error){
//     console.log("error:",error)
// }
// }
// res()


// function getdata(num){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             if(num%2===0){
//                 resolve("succesful :"+num)
//             }
//             else{
//                 reject("error at :" +num)
//             }

//         },1000)
//     })
// }

//   async function res(){
//     for(let i=0; i<=5; i++)
//     try{
//     const result=await getdata(i)
//  console.log(result)
//     }
//     catch(err){
//         console.log(err)
//     }
//  }
//  res()


// function multiply(num){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         resolve(num*2)
//         },1000)
//     })
// }
// async function res() {
//     const a=await multiply(1)
//     console.log(a)
//     const b=await multiply(a)
//     console.log(b)
//     const c=await multiply(b)
//     console.log(c)
      
//     const d=await multiply(c)
//     console.log(d)
      
// }
// res()


// function login(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("shash")
//         },2000);
//     })
// }

// function fetchProfile(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("maya")
//         },2000);
//     })
// }


// function fecthPost(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve("name")
//         },2000);
//     })
// }
//  async function res(){
//    const result=await Promise.all([login(),fetchProfile(),fecthPost()])
//    console.log(result)
//    console.log("all data loaded")
//  }
// res()




// function divide(a,b){
// return new Promise((resolve,reject)=>{
//     if (b===0){
//         reject ("cannot divide:" )
//     }else{
//         resolve(a/b )
//     }
// })
// }
//  async function rs() {
//     const arr = [[10,2], [5,0], [8,4]]
//     for([a,b] of arr)
//         try{
//     const res=await divide(a,b)
//     console.log(`result ${a}/${b} :`,res)
//         } catch(err){
//             console.log(`error at ${a}/${b} :`,err)

//         }
//  }
//  rs()


function task(num){
return new Promise((resolve)=>{
    setTimeout(()=>{
    resolve(num%2==0)
    },1000)
})
}
function task(num){
return new Promise((resolve)=>{
    setTimeout(()=>{
    resolve(num%2!==0)
    },2000)
})
}
async function rs(){
    try{
 await Promise.all([1,2,3,4,5])
}
}
