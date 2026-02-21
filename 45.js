// async & AWAIT
// async====>async ek keyword hai jo function ke aage lagate hain. Jab kisi function ke aage async laga dete ho, toh wo function hamesha Promise return karta hai.

// AWAIT===> await sirf async function ke andar use hota hai.await ka matlab:“Ruko jab tak Promise resolve na ho jaye”Ye promise ka result aane tak code ko pause karta hai (but poora JS block nahi hota).
 
const myfun=function(a,b){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data :", a+b)
            resolve()
        },2000)

    })
}

async function getdata(){
    await myfun(1,2);
    console.log("getting data....2")
    await myfun(2,3);
     console.log("getting data....3")
    await myfun(3,3);
     console.log("getting data....4")
    await myfun(4,7);
}
getdata()


// const myfun = new Promise((resolve,reject)=>{
//     let succes=true
//     setTimeout(()=>{
//         if(succes){
//             resolve("code succes")
//         }
//         else{
//             reject("technical issue")
//         }
//     },1000)
// })


function mypro(dataid){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            if(dataid===1){
            resolve("id:1,name:maya")
            }else{
                reject("technical error")
            }
        },2000)
        
    })
}

async function asynfun() {
    try{
    let user=await mypro(9)
    console.log("user data",user)
    } catch (error){
        console.log(error)
        }finally{
            console.log("process complete")
        }

}

asynfun()



