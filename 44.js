// PROMISE CHAIN===>ek Promise ke then() se jo result mile, us result ko next then() me use karna.Isse async kaam sequence (line by line) me execute hote hain.
 const mypro=function(){
 return new Promise((resolve)=>{
    setTimeout(()=>{
     resolve(10)
    },2000)
 })
}
 mypro()
 .then(num=>{
    console.log("first  then",num)
    return num*2
 })
.then(num=>{
    console.log("second then",num)
     return num*7
})
.then(num=>{
    console.log("third then",num)
return num-2

})
.catch((err)=>{
    console.log(err)
})












// const mypro = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve(10)
//   }, 2000)
// })

// mypro
//   .then(num => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         console.log("first then", num)
//         resolve(num * 2)
//       }, 2000)
//     })
//   })
//   .then(num => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         console.log("second then", num)
//         resolve(num - 3)
//       }, 2000)
//     })
//   })
//   .then(num => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         console.log("third then", num)
//         resolve(num / 2)
//       }, 2000)
//     })
//   })
//   .catch(err => {
//     console.log(err)
//   })



