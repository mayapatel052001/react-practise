// CLASS IN JS

// class createuser{
//     constructor(fname,lname,age,add,hobby){
//         this.fname=fname;
//         this.lname=lname;
//         this.age=age;
//         this.add=add;
//         this.hobby=hobby;
//     }
//     about(){
//         return `my name is ${this.fname} ${this.lname}`
//     }
//     is18(){
//         return this.age>=18;
//     }
//     sing(){
//         return `la la la laaaalaa`
//     }
// }
// const user1=new createuser("maya","patel",9,"indore","dance")
// const user2=new createuser("shash","sharma",19,"dhamnod","traveling")
// const user3=new createuser("amish","verma",90,"bhopal","singing")
// console.log(user2.is18())


// example

class animal{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    eat(){
        return`${this.name} is eating`;
    }
    issupercute(){
        return this.age<=1
    }
    iscute(){
        return true;
    }
}
const animal1=new animal("tom",2)
const animal2=new animal("tommy",1)
console.log(animal1.issupercute())


class dog{
    constructor(name,age){
       this.name=name;
        this.age=age
    }
     eat(){
        return`${this.name} is eating`;
    }
    issupercute(){
        return this.age<=1
    }
    iscute(){
        return true;

}
}
const