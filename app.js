gsap.registerPlugin(ScrollTrigger);

// her .reveal alanına sırayla animasyon uygula
document.querySelectorAll(".reveal").forEach((el, i) => {
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 80%",
      toggleActions: "play none none none"
    },
    opacity: 1,
    y: 0,
    duration: 1,
    delay: i * 0.2 // sırayla animasyon efekti (0.2 saniye farkla)
  });
});
