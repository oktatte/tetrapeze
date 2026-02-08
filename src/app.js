import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

const doc = {
    nav: document.querySelector('nav'),
    container: document.querySelector('.container')
}

function home() {
    doc.container.innerHTML = `
        <h1>Home</h1>
        <p>
            Trapéz területszámítás
        </p>
    `
}

function about() {
    doc.container.innerHTML = `
        <h1>Névjegy</h1>
        <p>
            tetrapeze
        </p>
        <p>
            2026-02-08
        </p>
        <div>
            <a href="https://github.com/oktatte/tetrapeze" target="_blank">
                https://github.com/oktatte/tetrapeze
            </a>
        </div>
    `
}

function trapeze() {
    doc.container.innerHTML = `
        <h1>Trapéz</h1>
        <form id="trapezeForm">
            <div class="mb-3">
                <label for="baseA" class="form-label">"A" Alap</label>
                <input type="number" class="form-control" id="baseA" placeholder="Alap A">
            </div>
            <div class="mb-3">
                <label for="baseC" class="form-label">"C"Alap</label>
                <input type="number" class="form-control" id="baseC" placeholder="Alap C">
            </div>

            <div class="mb-3">
                <label for="height" class="form-label">Magasság</label>
                <input type="number" class="form-control" id="height" placeholder="Magasság">
            </div>
            <button type="submit" class="btn btn-primary">Készít</button>

            <div class="mb-3">
                <label for="area" class="form-label">Terület</label>
                <input type="number" class="form-control" id="area" readonly>
            </div>

        </form>
    `

    const form = document.querySelector('#trapezeForm')
    form.addEventListener('submit', (event) => {
        event.preventDefault()
        const baseA = Number(form.querySelector('#baseA').value)
        const baseC = Number(form.querySelector('#baseC').value)
        const height = Number(form.querySelector('#height').value)
        const area = calculateTrapezeArea(baseA, baseC, height)
        form.querySelector('#area').value = area
    })
}

const routes = {
    home: home,
    about: about,
    trapeze: trapeze
}

function render(path) {
    const hash = window.location.hash.replace('#/', '') || 'home'
    const target = routes[hash] ? hash : 'home'

    if (routes[target]) {
        routes[target]();
    } else {
        doc.container.innerHTML = "<h1>404</h1>";
    }    
}

function refreshUrl(target) {
    window.history.pushState({}, '', target)
}

doc.nav.addEventListener('click', (event) => {

    const link = event.target.closest('a')
    if(!link) return
    
    event.preventDefault()

    const target = link.getAttribute('href')
    refreshUrl(target)
    render(target)
})

window.addEventListener('popstate', () => {
    render(window.location.pathname)
})

function calculateTrapezeArea(baseA, baseC, height) {
    return (baseA + baseC) / 2 * height
}

render(window.location.pathname)
