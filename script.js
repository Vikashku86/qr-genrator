let input = document.querySelector("input")
let btn = document.querySelector(".btn")
let image = document.querySelector(".qrimage")

let box1 =document.querySelector(".imgbox")
let url =`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input.value}`



function qrcode(){
    let item = input.value
    image.src = url+item
    input.value =""

}
btn.addEventListener("click",()=>{
qrcode()
})