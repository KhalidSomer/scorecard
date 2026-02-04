let homeScore = 0;
let guestScore = 0;

const homeScoreEl = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");

function addHome(points) {
    homeScore += points;
    homeScoreEl.textContent = homeScore;
}

function addGuest(points) {
    guestScore += points;
    guestScoreEl.textContent = guestScore;
}

function reset() {
    homeScore = 0;
    guestScore = 0;
    homeScoreEl.textContent = homeScore;
    guestScoreEl.textContent = guestScore;
}

function save() {
    localStorage.setItem("homeScore", homeScore);
    localStorage.setItem("guestScore", guestScore);
}

function load() {
    homeScore = Number(localStorage.getItem("homeScore")) || 0;
    guestScore = Number(localStorage.getItem("guestScore")) || 0;
    homeScoreEl.textContent = homeScore;
    guestScoreEl.textContent = guestScore;
}
