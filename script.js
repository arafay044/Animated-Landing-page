// code for smooth scroll
const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

// mouse animation

function circleMouseFollower() {
  window.addEventListener("mousemove", (event) => {
    document.querySelector(
      "#minicircle"
    ).style.transform = `translate(${event.clientX}px,${event.clientY}px)`;
  });
}

// hero section animation

function heroAnimation() {
  let tl = gsap.timeline();
  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 2,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 2,
      delay: -1,
      stagger: 0.2,
    })
    .from("#hero-footer", {
      y: "-10",
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: Expo.easeInOut,
    });
}

circleMouseFollower();
heroAnimation();

const elem = document.querySelectorAll(".elem");
elem.forEach((ele) => {
    var rotate = 0;
    var diffrot = 0;
  ele.addEventListener("mousemove", (event) => {
    let diff = event.clientY - ele.getBoundingClientRect().top;
    diffrot = event.clientX - rotate;
    rotate = event.clientX;
    
    gsap.to(ele.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: event.clientX,
      rotate:gsap.utils.clamp(-20,20,diffrot),
    });
  });
});

elem.forEach(ele => {
    ele.addEventListener("mouseleave", (event) => {
        gsap.to(ele.querySelector('img'), {
            opacity:0,
        })
    })
})
