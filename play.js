const inputColorValue = document.getElementById("input-color")
let inputColor = inputColorValue.value.slice(1)
const mode = document.getElementById('mode')



function renderColors(hexCode, mode) {
    fetch(`https://www.thecolorapi.com/scheme?hex=${hexCode}&mode=${mode}`)
    .then(res => res.json())
    .then(data => {
        const color = data.colors

        const colors = document.querySelectorAll('.color')
        colors.forEach((colors, index) => {
            colors.style.backgroundColor = color[index].hex.value
        })

        const spans = document.querySelectorAll('.colorful-span')
        spans.forEach( (span, index = 0) => {
            span.textContent = color[index].hex.value
        })
    })
}

renderColors(inputColor, mode.value)

document.getElementById("get-color-btn").addEventListener('click', () => {
    renderColors(inputColorValue.value.slice(1), mode.value)
})