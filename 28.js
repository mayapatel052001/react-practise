// important  array method 
// foreach
// map
// filter
// reduce
// const fruit=["apple","banana","grapes","stwaberry"]
// fruit.forEach((fruits,index)=>{
//     console.log(fruits,index)
// })


// const user=[
// {firstname:"maya",surname:"patel",age:34},
// {firstname:"harshit",surname:"sharma",age:94},
// {firstname:"gaurav",surname:"verma",age:34},
// {firstname:"shash",surname:"shahu",age:34}
// ]
// user.forEach(users=>{
//     console.log("surname"," : ", users.surname)
//     console.log("firstname"," : ", users.firstname)
//     console.log("age"," : ", users.age)
// })

// const number=[3,4,2,5,6]
// number.forEach((numbers,index)=>{
//     console.log(numbers*2," :",index)
// })




// map
// const number=[2,3,45,6]
// const newnumber=number.map((item)=>{
//     return item%2!==0
// })

// console.log(newnumber)


// const user=[
//     {name:"maya",lname:"patel",age:67},
//     {name:"riya",lname:"sharma",age:57},
//     {name:"priya",lname:"verma",age:47},
//     {name:"siya",lname:"karma",age:27}
// ]
//  const newuser=user.map((item)=>{
//     return (`${item.name} ${item.lname} ${item.age}`)
    
//  })
//  console.log(newuser)



// filter
// const filters=[2,1,3,4,5,6,7,]
// const newfilter=filters.filter((item)=>{
//     return item>3
// })
// console.log(newfilter)

// reduce

// const number=[5,6,3,2,8,3,9,8]
// const numbers=number.reduce((accumulator,currentvalue)=>{
//     return accumulator+currentvalue
    
// },0)
// console.log(numbers)

const  usercart=[
    {production:1, pname:"mobil", price:20000},
    {production:2, pname:"tv", price:30000},
    {production:3, pname:"laptop", price:50000}    
]
 const cart=usercart.reduce((totalprice,currentproduct)=>{
    return totalprice+currentproduct.price
 },0)
 console.log(cart)