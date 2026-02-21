// const key="email"
// const person={
//     gender:"female",
//     name:"maya",
//     surname:"patel",
//     hobbies:["dance","travling","sleeping"]
// }
// person[key]="mayap9889@gmail.com"
// person.age=56
// console.log(person)

// how to iterate object
//  const person={
//     firstname:"shash",
//     lastname:"patel",
//     age:45,
//     add:"indore"
//  }
//  for(object in person)
//     console.log(person[object])
//     console.log(object," :",person[object])



//     // object.keys use
//     const person={
//     firstname:"shash",
//     lastname:"patel",
//     age:45,
//     add:"indore"
//  }
//  console.log(typeof (Object.keys(person)))
//  console.log(Array.isArray((Object.keys(person))))
  
 

// iterate use for of
// const person={
//     firstname:"shash",
//     lastname:"patel",
//     age:45,
//     add:"indore"
//  }
//  for(object of Object.keys(person))
//     console.log(object,":",person[object])


// // computed properties
// const key1="objkey1"
// const key2="objkey2"

// const value1="myvalue1"
// const value2="myvalue2"
// const obj={}
// obj[key1]=value1,
// obj[key2]=value2,
// console.log(obj)


// spread oprator

// const obj1={
//     key1:"value1",
//     key2:"value2",
// }
// const obj2={
//     key3:"value3",
//     key4:"value4"
// }
// const newobj={...obj1,...obj2,key5:"valu"}
// // const newobj={..."abcdefghijklmnopqrstuvwxyz"}
// console.log(newobj)



// object destructing
// const obj1={
//     value1:"item1",
//     value2:"item2",
//     value3:"item3",
// }
// // const{value1,value2}=obj1
// // const{value1:v1,value2:v2,}=obj1
// const{value1:v1,value2:v2,...dely}=obj1
// // console.log(v2,v1)
// console.log(dely)


// // object inside array
// const student=[
//     {studentid:1,firstname:"maya",lastname:"patel"},
//     {studentid:2,firstname:"shash",lastname:"sharma"},
//     {studentid:3,firstname:"siya",lastname:"karma"},
// ]
// for(mam of student)
// console.log(mam.firstname)

