const images = document.querySelectorAll(".bg img");
const glass = document.querySelector(".glass");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const triggerPoint = glass.offsetTop - window.innerHeight / 1.2;

  if (scrollY > triggerPoint) {
    // Blur increases when content appears
    images.forEach((img) => {
      img.style.filter = "blur(6px)";
    });
  } else {
    // Clear when content not visible
    images.forEach((img) => {
      img.style.filter = "blur(0px)";
    });
  }
});
