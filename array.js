// const array = [1, 2, 3, 4, 5]

// console.log(array.length)


// //map
// //filer
// //reduce

// const cars = new Array("bmw", 'volvo')
// console.log(cars)

// const obj = {
//     name: "maya",
//     age: 12
// }
// const arr = new Array(obj)
// console.log(arr[0].name)

//map method----react method

const array = [1, 2, 4, 5, 6]



const newArray = array.map((item)=>item+10)
// console.log(newArray)
// console.log(array)


//filter
const filteredArray = array.filter((item)=>item%2===0)
// console.log(filteredArray)


const data = [
    {name: "maya", age: 15},
    {name: "karishma", age: 17},
    {name: "gourav", age: 1},
]

const newData = data.filter((item)=>item.name==="maya" || item.age!==1)
// console.log(newData)

let students = [
  { name: "Amit", roll: 1 },
  { name: "Neha", roll: 2 }
];

// students.forEach(student => {
//   console.log(student.name);
// });
// for(mam of students){
//     console.log("name",mam.name)
//     console.log("age",mam.roll)}


    const arry=[1,8,2,3,4,5,6,7]
    const newArr=arry.filter((item)=>item%2!==0 || item>3)
    console.log(newArr)


