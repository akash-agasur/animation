const items = document.querySelectorAll(".list li");
const previewImg = document.getElementById("preview-img");

items.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    const imgSrc = item.getAttribute("data-img");
    previewImg.src = imgSrc;

    gsap.killTweensOf(previewImg);

    gsap.fromTo(
      previewImg,
      {
        clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
        opacity: 0,
        scale: 1.1,
      },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        opacity: 1,
        scale: 1,
        duration: 0.9,
        ease: "power4.out",
      }
    );
  });

  item.addEventListener("mouseleave", () => {
    gsap.to(previewImg, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  });
});
