const screenshots = [
  { src: "assets/game-screen-title.png"},
  { src: "assets/game-screen-song-select.png"},
  { src: "assets/game-screen-play.png"}
];

let currentShot = 0;
const screenshotViewer = document.getElementById("screenshotViewer");
const gameScreenshot = document.getElementById("gameScreenshot");
const shotCount = document.getElementById("shotCount");

function showScreenshot() {
  gameScreenshot.src = screenshots[currentShot].src;
  shotCount.textContent = (currentShot + 1) + " / " + screenshots.length;
}

function changeScreenshot(step) {
  currentShot += step;
  if (currentShot < 0) currentShot = screenshots.length - 1;
  if (currentShot >= screenshots.length) currentShot = 0;
  showScreenshot();
}

document.getElementById("prevShot").addEventListener("click", function () {
  changeScreenshot(-1);
});
document.getElementById("nextShot").addEventListener("click", function () {
  changeScreenshot(1);
});

let slideTimer = setInterval(function () {
  changeScreenshot(1);
}, 2000);

screenshotViewer.addEventListener("mouseenter", function () {
  clearInterval(slideTimer);
});
screenshotViewer.addEventListener("mouseleave", function () {
  clearInterval(slideTimer);
  slideTimer = setInterval(function () {
    changeScreenshot(1);
  }, 2000);
});