// loop using to apply css with document.querySelectorAll

// method	Return Type	Live / Static

// getElementsByClassName	HTMLCollection	Live
// getElementsByTagName	HTMLCollection	Live
// querySelectorAll	     NodeList	         Static

// Kya HTMLCollection me forEach() hota hai?
// 👉 ❌ Nahi

// ❓ Kya NodeList me forEach() hota hai?
// 👉 ✅ Haan


let menu= document.querySelectorAll("a")

// for(let i=0;i<menu.length;i++){
//     const men=menu[i]
//     men.style.background="green"
//     men.style.color="white"
//     men.style.fontWeight="bold"
// }

let men=Array.from(menu)
console.log(Array.isArray(men))
menu.forEach((item)=>{
 item.style.background="green"
item.style.color="white"
item.style.fontWeight="bold"
})
