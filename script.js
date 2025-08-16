
const headerRight = document.querySelector('#headerRight')
let menuButtonTogle = false
const line1 = document.getElementById('line1')
const line2 = document.getElementById('line2')
document.addEventListener('click', (e) => {
    if (e.target.matches('#mobileNav') || e.target.matches('#line1') || e.target.matches('#line2')) {
        menuButtonTogle = !menuButtonTogle
        menuButtonTogle ? (
            headerRight.style = " bottom: 0;",
            document.getElementById('mobileNav').style.position = 'fixed',
            line1.style.position = 'absolute',
            line2.style.position = 'absolute',
            line1.style.transform = 'rotate(315deg)',
            line2.style.transform = 'rotate(225deg)'
        ) : (
            headerRight.style = " bottom: -100%;",
            document.getElementById('mobileNav').style.position = 'absolute',
            line1.style.transform = 'rotate(0deg)',
            line2.style.transform = 'rotate(0deg)',
            line1.style.position = 'relative',
            line2.style.position = 'relative'
        )
    }



})













// photo gallery functions




const pgPreview = document.querySelector('#pgPreview')



// buttons
const img1 = document.querySelector('#img1')
const img2 = document.querySelector('#img2')
const img3 = document.querySelector('#img3')
const img4 = document.querySelector('#img4')
const img5 = document.querySelector('#img5')
const img6 = document.querySelector('#img6')
const img7 = document.querySelector('#img7')


const imgArr = [img1, img2, img3, img4, img5, img6, img7];
let interval = setInterval(() => {
    if (index >= 7) {
        index = 1
        previewImgToggle(index)
    } else {
        index += 1
        previewImgToggle(index)
    }


}, 5000);
let index = 1;
img1.classList.add('active')
document.addEventListener('click', (e) => {
    if (e.target.matches('#img1') ||
        e.target.matches('#img2') ||
        e.target.matches('#img3') ||
        e.target.matches('#img4') ||
        e.target.matches('#img5') ||
        e.target.matches('#img6') ||
        e.target.matches('#img7')) {
        const imgIndex = Number(e.target.dataset.id)
        index = imgIndex
        previewImgToggle(index)
        console.log(index)
        clearInterval(interval)
        interval = setInterval(() => {
            if (index >= 7) {
                index = 1
                previewImgToggle(index)
            } else {
                index += 1
                previewImgToggle(index)
            }

        }, 5000);
    }



})

function previewImgToggle(index) {
    switch (index) {
        case 1:

            pgPreview.src = img1.src

            imgArr.forEach(element => {
                element.classList.remove('active')
            })
            img1.classList.add('active')
            break;
        case 2:


            pgPreview.src = img2.src
            imgArr.forEach(element => {
                element.classList.remove('active')
            })
            img2.classList.add('active')
            break;
        case 3:


            pgPreview.src = img3.src
            imgArr.forEach(element => {
                element.classList.remove('active')
            })
            img3.classList.add('active')
            break;
        case 4:


            pgPreview.src = img4.src
            imgArr.forEach(element => {
                element.classList.remove('active')
            })
            img4.classList.add('active')
            break;
        case 5:


            pgPreview.src = img5.src
            imgArr.forEach(element => {
                element.classList.remove('active')
            })
            img5.classList.add('active')
            break;
        case 6:


            pgPreview.src = img6.src
            imgArr.forEach(element => {
                element.classList.remove('active')
            })
            img6.classList.add('active')
            break;
        case 7:


            pgPreview.src = img7.src
            imgArr.forEach(element => {
                element.classList.remove('active')
            })
            img7.classList.add('active')
            break;

        default:
            break;
    }
}

const nextPreview = document.querySelector('#nextPreview')
nextPreview.onclick = () => {
    if (index >= 7) {
        index = 1
        previewImgToggle(index)
        clearInterval(interval)
        interval = setInterval(() => {
            if (index >= 7) {
                index = 1
                previewImgToggle(index)
            } else {
                index += 1
                previewImgToggle(index)
            }

        }, 5000);
    } else {
        index += 1
        previewImgToggle(index)
        clearInterval(interval)
        interval = setInterval(() => {
            if (index >= 7) {
                index = 1
                previewImgToggle(index)
            } else {
                index += 1
                previewImgToggle(index)
            }

        }, 5000);

    }
}


const prevPreview = document.querySelector('#prevPreview')
prevPreview.onclick = () => {
    if (index <= 1) {
        index = 7
        previewImgToggle(index)
        clearInterval(interval)
        interval = setInterval(() => {
            if (index >= 7) {
                index = 1
                previewImgToggle(index)
            } else {
                index += 1
                previewImgToggle(index)
            }

        }, 5000);
    } else {
        index -= 1
        previewImgToggle(index)
        clearInterval(interval)
        interval = setInterval(() => {
            if (index >= 7) {
                index = 1
                previewImgToggle(index)
            } else {
                index += 1
                previewImgToggle(index)
            }

        }, 5000);
    }
}



//map
let map = L.map('map').setView([36.18399, -115.95526], 10);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Add a marker
L.marker([36.18399, -115.95526]).addTo(map)
    .bindPopup('The Ridge Reality Group')
    .openPopup();