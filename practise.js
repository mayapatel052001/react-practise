// let arr = [1, 2, 3, 4, 5]

// let newArr = arr.reduce((ac, cu)=>{
//     return ac * cu
// },0)

// // console.log(newArr)

// let arr2 = [1, 3, 4, 5, 6, 7, 8, 10]

// let newArr2 = arr2.reduce((x, y)=>{
//     if(y%2!==0){
//         x = x*y
//     }
//     return x
// }, 1)

// console.log(newArr2)


// closures

// function add(){
//     var a=10
//     var b=20
//     console.log(a+b)

//     function multiply(){
//         var c=6
//         console.log(a*b*c)
//     }
//    multiply()
// }
// add()

// var a=10
// var b=a
// b=20
// console.log(b)

const obj={
    name:"aman" 
}
var newobj=obj
    newobj.name="maya"

console.log()