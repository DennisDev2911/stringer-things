// SCROLL SUAVE -> ANIMAÇÕES -> ANIMAÇÕES COM ROLAGEM

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
  smooth: 1.5,
  effects: true,
});

function animarPagina() {
  // ANIMAÇÕES HERO

gsap.from(".hero", {
  opacity: 0,
  duration: 1,
});

gsap.from("picture:nth-child(2)", {
  y: 60,
  duration: 1,
});

gsap.from("picture:nth-child(1)", {
  y: -60,
  duration: 1,
});

// ANIMAÇÕES CARDS

gsap.from(".card", {
  opacity: 0,
  filter: "blur(10px)",
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".cards",
    start: "0% 80%",
    end: "100% 70%",
    scrub: true,
  },
});

gsap.from(".secaoObrigado ul li", {
  opacity: 0,
  x: 40,
  filter: "blur(10px)",
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".secaoObrigado ul",
    start: "0% 80%",
    end: "100% 70%",
    scrub: 2,
  },
});

// ANIMAÇÕES FOOTER

gsap.from("footer", {
  y: "-30%",
  immediateRender: false,
  scrollTrigger: {
    trigger: "footer",
    scrub: true,
    invalidateOnRefresh: true,
    end: "100% 100%",
  },
});

// LETRAS ANIMADAS  -> PRE LOADER

// SELECIONE TODOS OS ELEMENTOS COM A CLASSE "textSplit"
const grupoTextoSplit = document.querySelectorAll(".textoSplit");

// Anime cada elemento desse grupamento -> forEach

grupoTextoSplit.forEach((textoUnicoSplit) => {
  const split = SplitText.create(textoUnicoSplit, {
    type: "lines, words, chars",
    mask: "lines",
  });

  gsap.from(split.chars, {
    y: 40,
    opacity: 0,
    duration: 0.3,
    stagger: 0.03,
    scrollTrigger: {
        trigger: textoUnicoSplit,
    }
  });
});
}



// PRELOADER -> CRIA TIMELINE

const tl = gsap.timeline({
  onComplete(){
    animarPagina()
    gsap.to("#preloader", {
      opacity: 0,
      onComplete(){
        gsap.to("#preloader", {
          display: "none"
        })
      }
    })
  }
});

tl.to("#preloader path", {
  duration: 2.5,
  strokeDashoffset: 0
})

tl.to("#preloader path", {
  fill: "rgb(255, 13, 13)",
  duration: .5,
  strokeDashoffset: 0
})