// oject literal
// var person={
//     name:"maya",
//     age:24,
//     add:"indore"
// }
// // person.name="shashya"
// // person.age=25
// // person.add="dhamnod"
// person.rollno=90

// delete person.name
// console.log(person)

// console.log(person.name)
// console.log(person.age)


// // new object
// var user=new Object()
//  user.name="maya";
// user.age=24;
// user.add="indore"
// console.log(user)


// function method

// var student={
//     firstname:"maya",
//     lastname:"patel",
//     greet: function(){
//         console.log("hello" + this.firstname + this.lastname)
//  }
// }
// student.greet()


// var fruit={
//     first:"apple",
//     second:"banana",
//     greet:function(){
//      console.log ( "good morning" +" "+ this.first +" "+ this.second)
//     }
// }
// fruit.greet()

destructering
const person={
    fname:"maya",
    surname:"patel",
    age:23
}
 const {fname,surname } = person
 console.log(fname,surname)


// key change
// const student={
//     firstname:"maya",
//     lastname:"patel",
//     rollno:65
// }
// // console.log(student)

// const {firstname:myfirstnam, lastname:mylname,rollno:myrollno} = student

//  console.log(myfirstnam)



// reverse string using function nd loop

const reverse=(string)=>{
    let reversed=""
    for(i=string.length-1; i>=0; i--){
        reversed=reversed+string[i]

    }
    return reversed
}
console.log(reverse("sahil"))