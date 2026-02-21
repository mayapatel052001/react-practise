// SET(it is iterables)====> VALUE KA COLLECTION WITHOUT REPETITION // sirf unique value store hoti hain (duplicate not allow)
// SET USE====> DUPLICATE REMOVE KRNE K LIYE //UNIQUE VALUE CHAHIYE  HO // FAST SEARCHING K LIYE

const myset= new Set([1,3,3,4,5,6,6,6,6])
// console.log(myset)

// const myset= new Set();
// // VALUE ADD KRNA
// myset.add(10)
// myset.add(20)
// myset.add(30)
// console.log(myset)


// VALUE SERACH KRNA(.has)
// console.log(myset.has(89))

// 2ND EXAMPLE .has()
// if(myset.has(10)){
//     console.log("10 is present")
// }
// else{
//     console.log("not present")
// }


// SET PR LOOP LAGANA
// for(item of myset){
//     console.log(item)
// }

// SET KI SIZE BATATA HAI(WITH REMOVE DUPLICATE)
// console.log(myset.size)

// VALUE DELETE KARTA HAI
// const set= new Set ([1,2,3,4])
// set.delete(2)
// console.log(set)


// const myarray=[1,2,3,4,4,4,5,6,6]
// const newArr= new Set(myarray)
// console.log(newArr)