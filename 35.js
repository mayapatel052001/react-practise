// CALL===> JS ME CALL() EK METHOD HOTI HAI JO FUNCTION KO TURANT CALL KRTA HAI  OR SATH HI THIS KI VALUE MANUALLY SET KRTA HAI
// call() se hum function ko kisi bhi object ke sath chala sakte hain, bina function ko object ke andar likhe.

function about(hobby,favmusician){
        console.log(" my name is " +  this.fname + " my age is " + this.age, " my hobby is " + hobby + " my favmusician is " + favmusician)
    }

const person1={
    fname:"maya",
    lname:"patel",
    age:24,
    }
const person2={
    fname:"shash",
    lname:"verma",
    age:24
}
about.call(person1,"dance" ,"moazart")



// *apply()*===>JS me apply() bilkul call() jaisa hota hai — bas arguments pass karne ka tareeqa different hota hai / Function ko turant call karta hai / this ko manually set karta hai / Arguments array ke form me pass hote hain

// function about(hobby,musician){
//     console.log(`my name is ${this.fname} and my age is ${this.age} my hobby is ${hobby} my favmusician is${musician}`)
// }
//  const person1={
//     fname:"gaurav",
//     age :90
//  }
//  const person2={
//     fname:"harshit",
//     age :90
//  }
//  const person3={
//     fname:"suyash",
//     age :90
//  }
//  about.call(person1,"dance","buzz")
//  about.call(person2,"dance","buzz")
//  about.call(person3,"dance","buzz")

// *BIND===>call() / apply() turant function chala dete hain,lekin bind() function ko nahi chalata — balki ek naya function return karta hai jisme this permanently fix ho jata hai.
// function about(hobby,musician){
//     console.log(`my name is ${this.fname} and my age is ${this.age} my hobby is ${hobby} my favmusician is${musician}`)
// }
//  const person1={
//     fname:"gaurav",
//     age :90
//  }
//  const person2={
//     fname:"harshit",
//     age :90
//  }
//  const person3={
//     fname:"suyash",
//     age :90
//  }
//  const fun =about.bind(person2,"dance","buzz")
// fun()


//  THIS IN ARROW Function==>Arrow function ka apna this nahi hota. Ye parent scope ka this use karta hai.
// const user = {
//  name: "Arvind",
//  greet: () => {
//  console.log(this.name);
//  }
// };
// user.greet(); // undefined

