// CLON USING (Object.assign)

// const user={
//     name:"maya",
//     lname:"patel"
// }
// const user2=Object.assign({},user)
// user.age=46
// console.log(user2)
// console.log(user)

// OPTIONAL CHAINING(?.)===> agar value ho to aage bado otherwise undefine de do
const user={
 name:"maya",
 lname:{lastname:"patel"}
}
console.log(user.name)
// console.log(user?.lname?.lastname)
