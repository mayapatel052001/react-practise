// new===> JavaScript me constructor function ke sath use hota hai.
// Jab tum new use karte ho, JS automatically 4 steps follow karta hai 👇
// 1️⃣ Ek empty object create hota hai
// [2]this ko us object se bind karta hai
// 2️⃣ Us empty object ka proto constructor ke prototype se link ho jata hai
// 4️⃣ Wo object return ho jata hai (automatically)


const creatfun=function(fname,lname,age,address,hobby){
    this.fname=fname
    this.lname=lname
    this.age=age
    this.address=address
    this.hobby=hobby
    return this
}
creatfun.prototype.about=function(){
        return `my name is ${this.fname} ${this.lname} and my age is${this.age}`
    }
    creatfun.prototype.is18=function(){
        return this.age>=18
    }
creatfun.prototype.sing=function(){
    return `lalallallallllla`
}

 const user1=new creatfun("maya","patel",78,"indore","dance")
 const user2= new creatfun("chhaya","sharma",8,"india","singing")
 const user3=new creatfun("priya","karma",7,"mumbai","cricket")
 console.log(user2)
console.log(user2.sing())
console.log(user2.is18())
console.log(user2.about())






let numbers=[1,2,3,4,5]
console.log(Array.prototype)
// console.log(Object.getPrototypeOf(numbers))
console.log(numbers)