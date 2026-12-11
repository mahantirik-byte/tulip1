
const flowers = document.querySelector(".flowers");

// Create floating hearts
function createHeart() {
  const heart = document.createElement("div");

  heart.innerHTML = "💜";
  heart.className = "floating-heart";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (18 + Math.random() * 20) + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// Hearts keep floating
setInterval(createHeart, 700);

// Tulip and heart click effect
if (flowers) {
  flowers.addEventListener("click", () => {
    createHeart();

    flowers.style.transform = "scale(1.3)";

    setTimeout(() => {
      flowers.style.transform = "scale(1)";
    }, 300);
  });
}

// Welcome message
console.log("A little surprise for Sunanda 💜");
