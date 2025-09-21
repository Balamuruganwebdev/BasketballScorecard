let homeScoreCount = 0;
let guestScoreCount = 0;
let homeScoreCard = document.getElementById("homeScore");
let guestScoreCard = document.getElementById("guestScore");

console.log(homeScoreCard);
console.log(guestScoreCard);

function addHome(add1) {
  homeScoreCount += add1;
  homeScoreCard.textContent = homeScoreCount;
}

function addGuest(add1) {
  guestScoreCount += add1;
  guestScoreCard.textContent = guestScoreCount;
}

function reset() {
  homeScoreCount = 0;
  guestScoreCount = 0;

  homeScoreCard.textContent = homeScoreCount;
  guestScoreCard.textContent = homeScoreCount;
}
