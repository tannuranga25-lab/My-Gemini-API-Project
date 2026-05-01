let i1 = document.getElementById('input1')
let btn1 = document.getElementById('btn1')

let i2 = document.getElementById('input2')
let btn2 = document.getElementById('btn2')

let i3 = document.getElementById('input3')
let btn3 = document.getElementById('btn3')

let i4 = document.getElementById('input4')
let btn4 = document.getElementById('btn4')

let p1 = document.getElementById('p1')
let p2 = document.getElementById('p2')
let p3 = document.getElementById('p3')
let p4 = document.getElementById('p4')


 btn1.addEventListener("click",definitonfinder)
//  let api = env.API_KEY



 let api = `AIzaSyAaeoMmbdEwpxrF1DojXVztxmgPonypLgM`;


let flash = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${api}`



//------one
async function definitonfinder(){

    let input = i1.value

    p1.innerText = "Wait karlo thoda varna chale jao"
    try {
         let fetcch = await fetch(flash,{
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },

    body:  JSON.stringify({
        contents: [{
            parts: [{

                text: `Give me a simple defination on the topic ${
                input
                } remove all * and # and extra spaces`
            }]
        }]

    })
})

let data = await fetcch.json()
let actualdata = data.candidates[0].content.parts[0].text

actualdata = actualdata.replaceAll('*', '');

p1.innerText = actualdata
    } catch (error) {
        console.log(error)
        p1.innerText = "could not get the definition......."
        
    }

   }

//two

btn2.addEventListener("click",Ideaspark)
async function Ideaspark() {
 let input = i2.value
 p2.innerText = "loading Data"

 try {

    let fetcch = await fetch(flash,{
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        contents: [{
            parts: [{
                text: `give me unique ideas on  topic ${input} remove all * and # and extra spaces, and give answer in points`
            }]
        }]
    })



 })


 let data =  await fetcch.json()
 let actualdata = data.candidates[0].content.parts[0].text

 actualdata = actualdata.replaceAll('*', '');
 

 p2.innerText = actualdata


    
 } catch (error) {
    console.log(error)
    p2.innerText = "koi ni chatgpt se dekho lo yaani yaha error aa gya hai"
 }
 
}


// anything

btn3.addEventListener("click",Ask)
async function Ask() {
 let input = i3.value
 p3.innerText = "loading Data"

 try {

    let fetcch = await fetch(flash,{
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        contents: [{
            parts: [{
                text: `explain this topic${input} in very simple way give 10 points, remove all * and # and extra spaces`
            }]
        }]
    })



 });


 let data =  await fetcch.json();
 let actualdata = data.candidates[0].content.parts[0].text

 actualdata = actualdata.replaceAll('*', '');

 p3.innerText = actualdata


    
 } catch (error) {
    console.log(error)
    p3.innerText = "koi ni chatgpt se dekho lo yaani yaha error aa gya hai"
 }
 
}



// 4

btn4.addEventListener("click",Summary)
async function Summary() {
 let input = i4.value
 p4.innerText = "loading Data"

 try {

    let fetcch = await fetch(flash,{
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        contents: [{
            parts: [{
                text: `give summary of that paragraph ${input} in 50 words , remove all * and # and extra spaces` 
            }]
        }]
    })



 })


 let data =  await fetcch.json()
 let actualdata = data.candidates[0].content.parts[0].text

 actualdata = actualdata.replaceAll('*','');


 p4.innerText = actualdata


    
 } catch (error) {
    console.log(error)
    p4.innerText = "not get the data"
 }
 
}





