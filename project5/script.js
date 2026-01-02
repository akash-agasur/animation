const items = gsap.utils.toArray(".item");
const radius = 220;
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

items.forEach((item, i) => {
  item.angle = (i / items.length) * Math.PI * 2;
});

// Update mouse position
window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Animate circle around mouse
gsap.ticker.add(() => {
  items.forEach((item, i) => {
    item.angle += 0.005; // rotation speed

    const x = mouseX + Math.cos(item.angle) * radius;
    const y = mouseY + Math.sin(item.angle) * radius;

    gsap.set(item, {
      x: x,
      y: y,
      xPercent: -50,
      yPercent: -50,
    });
  });
});
