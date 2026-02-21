// PROTOTYPE====>Prototype ek object hota hai jisme methods & properties hoti hain jo dusre objects share kar sakte hain.Har function ke paas prototype hota hai


const creatfun=function(fname,lname,age,address,hobby){
    const user=Object.create(creatfun.prototype)
    user.fname=fname
    user.lname=lname
    user.age=age
    user.address=address
    user.hobby=hobby
    return user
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

 const user1=creatfun("maya","patel",78,"indore","dance")
 const user2=creatfun("chhaya","sharma",8,"india","singing")
 const user3=creatfun("priya","karma",7,"mumbai","cricket")
 console.log(user2)
console.log(user2.sing())
console.log(user2.is18())
console.log(user2.about())


