// sort method in array

// const num1=[5,74,9,56,32,89]
// num1.sort((a,b)=>{
//     return a-b
// })
// console.log(num1)


// const user=[
//     {product:1,pname:"p1",price:2000},
//     {product:2,pname:"p2",price:590},
//     {product:3,pname:"p3",price:4000},
//     {product:4,pname:"p4",price:200},
//     {product:5,pname:"p5",price:2}
// ]
// user.sort((a,b)=>{
//     return b.price-a.price
// })
// console.log(user)


// find method in array

// const userfind=[
//     {userid:1,username:"maya"},
//     {userid:2,username:"siya"},
//     {userid:3,username:"riya"},
//     {userid:4,username:"priya"},
// ]
// const ans=userfind.find((user)=>user.username===4)
// console.log(ans)

// const array=["hello","bye","goodmorning","lion"]
// const newarr=array.find((string)=>string.length==11)
// console.log(newarr)


// every method

// const number=[2,4,6,8,10]
// const newnum=number.every((item)=>item%2===0)
// console.log(newnum)

// const user=[
// {productname:"p1", price:456666},
// {productname:"p2", price:500000},
// {productname:"p3", price:950666},
// {productname:"p4", price:600000}
// ]
// const newuser=user.every((item)=>item.price>100000)
// console.log(newuser)


// // some method
// const array=[3,5,7,9,]
// const newArr=array.some((item)=>item%2===0)
// console.log(newArr)


// const user=[
// {productname:"p1", price:456666},
// {productname:"p2", price:500000},
// {productname:"p3", price:950666},
// {productname:"p4", price:60000000}
// ]
// const newuser=user.some((item)=>item.price>90000000)
// console.log(newuser)


// fill method(value,start,end)

// const myarray = new Array(10).fill(0)
// console.log(myarray)

// const num=[1,2,3,4,5,9,8,867]
// num.fill(9,1,8)
// console.log(num)


// splice method (start,delete,insert)

// const array=["item1","item2","item3","item4"]
// {delete}
// const deleteitem =array.splice(2,1)
// console.log(deleteitem)

// {insert}
// array.splice(2,0,"insrted item")
// console.log(array)

// {delete and insert together}
// const deleteditem=array.splice( 1,2,"inserteditem1","inserteditem2")
// console.log(deleteditem)