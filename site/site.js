let staticDta = document.getElementById("getDogs")
staticDta.addEventListener("click" , getDogs)

async function getDogs() {
    let staticDta = document.getElementById("getDogs")
    let imgtag = document.createElement("img")
    let response = await fetch('https://dog.ceo/api/breeds/image/random')
    let parsedData = await response.json()
    imgtag.src = parsedData['message']
    imgtag.alt ="a random dog" 
    staticDta.appendChild(imgtag)
    console.log(imgtag);
}

// let staticDta = document.getElementById("getfood")
// staticDta.addEventListener("click" , getfood)

// async function getfood( ) {
//     let staticDta = document.getElementById("getfood")
//     let imgtag = document.createElement("img")
//     let response = await fetch
// }