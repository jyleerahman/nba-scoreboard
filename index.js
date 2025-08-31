let homeTotalScore = document.getElementById("home-total-score")
let guestTotalScore = document.getElementById("guest-total-score")
let homecount = 0
let guestcount = 0

function homeget1Score() {
    homecount += 1
    homeTotalScore.innerText = homecount
}

function homeget2Score() {
    homecount += 2
    homeTotalScore.innerText = homecount
}

function homeget3Score() {
    homecount += 3
    homeTotalScore.innerText = homecount
}

function guestget1Score() {
    guestcount += 1
    guestTotalScore.innerText = guestcount
}

function guestget2Score() {
    guestcount += 2
    guestTotalScore.innerText = guestcount
}

function guestget3Score() {
    guestcount += 3
    guestTotalScore.innerText = guestcount
}