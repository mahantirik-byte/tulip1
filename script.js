
document.addEventListener("DOMContentLoaded", () => {
  const flowers = document.querySelectorAll(".flower");
  const hearts = document.querySelectorAll(".heart");

  flowers.forEach((flower) => {
    flower.addEventListener("click", () => {
      flower.classList.toggle("bloom");
    });
  });

  hearts.forEach((heart) => {
    heart.addEventListener("click", () => {
      heart.classList.toggle("active");
    });
  });

  // Floating hearts animation
  function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.transition = "transform 5s linear, opacity 5s";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform = "translateY(-100vh)";
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 5000);
  }

  setInterval(createHeart, 1200);
});
