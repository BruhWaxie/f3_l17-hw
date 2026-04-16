// Task #1
const btn1 = document.querySelector('#btn1')
const textArea1 = document.querySelector('#textArea1')

textArea1.addEventListener('input', () => {
    if (textArea1.value === '') {
        btn1.textContent = 'Button 1'
    } else {
        btn1.textContent = textArea1.value
    }
})


// Task #2
const img = document.querySelector('#img1')
const src1 = img.src
const src2 = './dog-with-a-rose.jpg'

img.addEventListener('mouseenter', () => {
    img.src = src2
})

img.addEventListener('mouseleave', () => {
    img.src = src1
})


// Task #3
const link = document.querySelector('#link1')

link.href = 'https://www.instagram.com'


// Task #4
const uList = document.querySelector("ul")

uList.firstChild.textContent = 'Item 67'