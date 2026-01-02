gsap.registerPlugin(ScrollTrigger);

const animation = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1,
    pin: true,
  },
});

// zoom in the text
animation.to(
  ".hero__heading",
  {
    scale: 15,
    x: "-50%",
    duration: 1,
    ease: "power4.inOut",
  },
  0
);

// fade out the hero once zoom finishes
animation.to(
  ".hero",
  {
    opacity: 0,
    duration: 0.4,
    ease: "power2.in",
  },
  1
);
