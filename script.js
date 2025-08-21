const addBtn = document.getElementById("add-btn");
const subBtn = document.getElementById("sub-btn");
const resetBtn = document.getElementById("reset-btn");
const input = document.getElementById("input");
const display = document.getElementById("display");

addBtn.addEventListener('click', () => {
    let value = Number(display.innerText)
    value += Number(input.value)
    display.innerText = value
})

subBtn.addEventListener('click', () => {
    let value = Number(display.innerText)
    value -= Number(input.value)
    display.innerText = value
})

resetBtn.addEventListener('click', () => {
    display.innerText = "0"
})
