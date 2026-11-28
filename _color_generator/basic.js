let colorCodes=[0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"]
let colorunit=document.getElementById("color-unit")
let display=document.getElementById("display")

const changeColor=()=>{

    let colorCode="#"

    for (let i =0;i<6;i++){
        let RandNo=Math.floor(Math.random()*16)
        colorCode+=colorCodes[RandNo]

    }
    display.style.backgroundColor=colorCode
    colorunit.innerHTML=colorCode
}