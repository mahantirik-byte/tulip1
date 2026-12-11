
const home = document.getElementById("home");
const night = document.getElementById("night");

const openTulip = document.getElementById("openTulip");
const openHeart = document.getElementById("openHeart");
const backButton = document.getElementById("backButton");

const starsContainer = document.getElementById("stars");
const shootingContainer = document.getElementById("shooting-stars");

// Create a starry sky
for (let i = 0; i < 90; i++) {
  const star = document.createElement("div");

  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration = (1.5 + Math.random() * 3) + "s";

  starsContainer.appendChild(star);
}

// Open the night sky
function openSurprise() {
  home.classList.add("hidden");
  night.classList.remove("hidden");
}

// Both icons open the surprise
openTulip.addEventListener("click", openSurprise);
openHeart.addEventListener("click", openSurprise);

// Back to the first screen
backButton.addEventListener("click", () => {
  night.classList.add("hidden");
  home.classList.remove("hidden");
});

// Create occasional shooting stars
function createShootingStar() {
  if (night.classList.contains("hidden")) return;

  const shootingStar = document.createElement("div");

  shootingStar.className = "shooting-star";
  shootingStar.style.left = (20 + Math.random() * 75) + "%";
  shootingStar.style.top = (5 + Math.random() * 45) + "%";

  shootingContainer.appendChild(shootingStar);

  setTimeout(() => {
    shootingStar.remove();
  }, 1300);
}

// One or two shooting stars occasionally
function scheduleShootingStar() {
  const delay = 4000 + Math.random() * 5000;

  setTimeout(() => {
    if (!night.classList.contains("hidden")) {
      createShootingStar();

      if (Math.random() > 0.5) {
        setTimeout(createShootingStar, 700);
      }
    }

    scheduleShootingStar();
  }, delay);
}

scheduleShootingStar();
