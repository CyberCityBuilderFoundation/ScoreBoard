let guestScore = 0
let homeScore = 0

document.getElementById("homescore").textContent = homeScore
document.getElementById("guestscore").textContent = guestScore

let guestScoreEl = document.getElementById("guestscore")
let homeScoreEl = document.getElementById("homescore")

function plusOne() {
    
    guestScore += 1
    
    guestScoreEl.textContent = guestScore 
}

function plusTwo() {
    
    guestScore += 2
    
    guestScoreEl.textContent = guestScore 
}

function plusThree() {
    
    guestScore += 3
    
    guestScoreEl.textContent = guestScore 
}


function plusOneH() {
    
    homeScore += 1
    
    homeScoreEl.textContent = homeScore 
}

function plusTwoH() {
    
    homeScore += 2
    
    homeScoreEl.textContent = homeScore 
}

function plusThreeH() {
    
    homeScore += 3
    
    homeScoreEl.textContent = homeScore 
}

function reset() {
    homeScore = 0
    guestScore = 0
    homeScoreEl.textContent = homeScore
    guestScoreEl.textContent = guestScore
}