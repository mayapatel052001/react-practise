// FETCH API
// 
// GET (READ) default BEHAVIOUR automatically use hoti hai

// const URL="https://jsonplaceholder.typicode.com/posts";
// async function getdata() {
//     const response = await fetch(URL);
//     console.log(response);
//    const data = await response.json();
//    console.log(data)
 
// }
// getdata();




// ERROR HANDLING

// fetch() sirf network error par reject hota hai,
// lekin agar server 404 ya 500 de to Promise reject nahi hota.
// Isliye hume manually check karna padta hai 👇


// const URL="https://jsonplaceholder.typicode.com/posts99"
// async function getdata(){
// try{
//  const response=  await fetch(URL)
// // if(!response.ok){
// //     throw new Error(`http error ! status:${response.status}`)
// // }
//  const data= await response.json()
//  console.log(data)
// }
// catch (err){
//  console.log("error issue",err)
// }
// }
// getdata()




// POST method (DATA bhejna) ( server pr naya data create krna )

const URL="https://jsonplaceholder.typicode.com/posts"
async function createpost(){
try{
const response = await fetch(URL ,{
    method: "POST",
    headers: {
        "Content-Type" : "application/json"
    },
    body: JSON.stringify({
        title:"NEW post",
        body:"This is a body part",
        userId: 2
    })
})
if (!response.ok){
    throw new Error("failed to cereat post")
}
const data=  await response.json()
console.log(data)
}
catch(error){
console.log("technical issue:", error)
}

}
createpost()