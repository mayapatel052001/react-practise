// SOLUTION USING object.create===>child ke paas greet() nahi haipar __proto__ ke through wo parent se le sakta hai  

// Object.create() JavaScript ka ek method hota hai jo naya object banata hai kisi existing object ko prototype bana kar.
// Simple words mein: parent–child relation create karta hai objects ke beech.

// const creatmethod={
//     about:function(){
//         return `my name is ${this.fname} ${this.lname} and my age is${this.age}`
//     },
//     is18:function(){
//         return this.age >=18
//     },
//     sing:function(){
//         return `toon na na na na`
//     }

// }
// const creatfun=function(fname,lname,age,address,hobby){
//     const user=Object.create(creatmethod)
//     user.fname=fname
//     user.lname=lname
//     user.age=age
//     user.address=address
//     user.hobby=hobby
//     return user
// }
//  const user1=creatfun("maya","patel",78,"indore","dance")
//  const user2=creatfun("chhaya","sharma",8,"india","singing")
//  const user3=creatfun("priya","karma",7,"mumbai","cricket")
//  console.log(user2)
// console.log(user2.sing())
// console.log(user2.is18())
// console.log(user2.about())



// EXAMPLE
const obj1={
    key1:"value1",
    key2:"value2"
}
const obj2=Object.create(obj1)
obj2.key3="value2"
// console.log(obj2.__proto__)
console.log(key1,obj2[key1])

