gsap.registerPlugin(MotionPathPlugin, Draggable);

const items = document.querySelectorAll(".item");
const numItems = items.length;

// Set items along the circular path
gsap.set(".item", {
  motionPath: {
    path: "#circlePath",
    align: "#circlePath",
    alignOrigin: [0.5, 0.5],
    start: -0.25,
    end: (i) => i / numItems - 0.25,
    autoRotate: true,
  },
});

// Make the container draggable for rotation
Draggable.create(".container", {
  type: "rotation",
  inertia: true,
  throwResistance: 15000,
  maxDuration: 0.3,
  snap: (endVal) => gsap.utils.snap(360 / numItems, endVal),
});

// Optional: Keyboard navigation
document.addEventListener("keydown", (e) => {
  const container = document.querySelector(".container");
  const angleStep = 360 / numItems;
  let currentRotation = gsap.getProperty(container, "rotation") || 0;

  if (e.key === "ArrowRight") {
    gsap.to(container, {
      rotation: currentRotation - angleStep,
      duration: 0.5,
      ease: "power2.out",
    });
  }
  if (e.key === "ArrowLeft") {
    gsap.to(container, {
      rotation: currentRotation + angleStep,
      duration: 0.5,
      ease: "power2.out",
    });
  }
});
