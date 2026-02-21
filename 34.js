// METHOD===>JAB KOI FUNCTION KISI OBJECT KI PROPERTY KE ROOP ME HOTA HAI TO  USE METHOD KEHTE HAIN

// THIS===>JIS OBJECT KE ANDAR METHOD CHAL RAHI HOTI HAI  "THIS" USI Object KO REFER KARTA HAI

// example-1
// const persom={
//     fname:"maya",
//     lname:"patel",
//     age:89,
//     about:function(){
//         console.log("my name is " + this.fname + " and my age is " + this.age)
//     }

// }
// persom.about()

// example-2
function info(){
    console.log(`my name is ${this.fname} and my lname is ${this.lname}`)
}
const persom1={
    fname:"maya",
    lname:"patel",
    age:67,
    about:info
}
const persom2={
    fname:"riya",
    lname:"sharma",
    age:12,
    about:info
}
const persom3={
    fname:"siya",
    lname:"karma",
    age:61,
    about:info
}
persom1.about()
persom2.about()
persom3.about()

// js ke andar this and window ek hi kam krte hai

// window object
