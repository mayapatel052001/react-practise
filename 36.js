// OOPS
//FUNCTION CREATE TO MULTIPLY OBJECT

function createuser(fname,lname,age,address,hobby,){
    const user={}
    user.fname=fname
    user.lname=lname
    user.age=age
    user.address=address
    user.hobby=hobby
    user.about=function(){
        return(`my name is ${ this.fname} ${this.lname} and my age is ${ this.age}`)
    }
    user.is18=function(){
        return(age>=45)
    }
    return user
}
const user1=createuser("maya","patel",67,"indore","dance")
console.log(user1)
const about= user1.about()
console.log(about)
const is18=user1.is18()
console.log(is18)