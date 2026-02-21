//  store methods in diffrent Object

const creatmethod={
    about:function(){
        return `my name is ${this.fname} ${this.lname} and my age is${this.age}`
    },
    is18:function(){
        return this.age >=18
    }
}
const creatfun=function(fname,lname,age,address,hobby){
    const user={}
    user.fname=fname
    user.lname=lname
    user.age=age
    user.address=address
    user.hobby=hobby
    user.about=creatmethod.about
    user.is18=creatmethod.is18
    return user
}
 const user1=creatfun("maya","patel",78,"indore","dance")
 const user2=creatfun("chhaya","sharma",8,"india","singing")
 const user3=creatfun("priya","karma",7,"mumbai","cricket")
 console.log(user2)
console.log(user2.about())
console.log(user2.is18())