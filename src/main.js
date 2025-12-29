import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import AOS from 'aos'
import 'aos/dist/aos.css'

import './styles/main.scss'

AOS.init({
  duration: 800,
  once: true
})

// 表單送出示範
const form = document.querySelector('#contactForm')
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    alert('表單已送出（示範用）')
    form.reset()
  })
}
