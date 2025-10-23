// let staticDta = document.getElementById("getDogs")
// staticDta.addEventListener("click" , getDogs)

// async function getDogs() {
//     let staticDta = document.getElementById("getDogs")
//     let imgtag = document.createElement("img")
//     let response = await fetch('https://dog.ceo/api/breeds/image/random')
//     let parsedData = await response.json()
//     imgtag.src = parsedData['message']
//     imgtag.alt ="a random dog" 
//     staticDta.appendChild(imgtag)
//     console.log(imgtag);
// }

let staticDta = document.getElementById("getjokes")
staticDta.addEventListener("click" , getjokes)

async function getjokes() {
    let staticDta = document.getElementById("getjokes")
    let imgtag = document.createElement("img")
    let response = await fetch(' https://official-joke-api.appspot.com/random_joke')
    let parsedData = await response.json()
    imgtag.src = parsedData['message']
    imgtag.alt = "a random jokes"
    staticDta.appendChild(imgtag)
    console.log(imgtag);
}