const color = prompt("введите цвет ")
 
if (color == "green"){
     document.body.style.background = "green"
    console.log(document.getElementById("text").innerText = "Фон изменен на зеленый")
}
else if (color == "red"){
     document.body.style.background = "red"
     console.log(document.getElementById("text").innerText = "Фон изменен на красный")
}
else if (color == "blue"){
     document.body.style.background = "blue"
     console.log(document.getElementById("text").innerText = "Фон изменен на синий")
} else {
     console.log(document.getElementById("text").innerText = "Ошибка! Введите корректный цвет")
 }


const color2 = prompt("Введите цвет светофора (red, yellow, green)")

const redLight = document.getElementById("red")
const yellowLight = document.getElementById("yellow")
const greenLight = document.getElementById("green")

if (color2 === "red" || color2 === "red") {
     redLight.style.backgroundColor = "red"
     console.log(document.getElementById("red").innerText = "STOP")
} else if (color2 === "yellow" || color2 === "yellow") {
     yellowLight.style.backgroundColor = "yellow"
     console.log(document.getElementById("yellow").innerText = "WAIT")
} else if (color2 === "green" || color2 === "green") {
     greenLight.style.backgroundColor = "green"
     console.log(document.getElementById("green").innerText = "GO")
} 
















 
 
