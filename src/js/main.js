import '../sass/style.scss'
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import lottie from "lottie-web";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.defaults({ markers: true });

// Lottie
const lottieAnimation = lottie.loadAnimation({
    container: document.getElementById("lottie-bg"),
    renderer: "svg",
    loop: false,
    autoplay: false,
    path: "animation.json"
});

lottieAnimation.addEventListener("DOMLoaded", () => {
    const playhead = {frame: 0};

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".lottie-section",
            start: "top top",
            end: "+=300%",
            scrub: true,
            pin: true,
            pinSpacing: false, // ОБЯЗАТЕЛЬНО для фиксации на 300vh
            anticipatePin: 1
        }
    });

    tl.to(playhead, {
        frame: lottieAnimation.totalFrames - 1,
        ease: "none",
        onUpdate: () => lottieAnimation.goToAndStop(playhead.frame, true)
    }, 0);

// Используем ">" (после предыдущей) или проценты длительности
    tl.to(".lottie-section", {backgroundColor: "#A9472C"}, 0.33)
        .to(".lottie-section", {backgroundColor: "#E6D2B5"}, 0.66);
});

const panels = gsap.utils.toArray(".panel");

panels.forEach((panel, i) => {

    ScrollTrigger.create({
        trigger: ".sections",
        start: () => `${i * window.innerHeight} top`,
        end: () => `${(i + 1) * window.innerHeight} top`,
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i)
    });

});

function setActive(i) {
    panels.forEach(p => p.classList.remove("active"));
    panels[i].classList.add("active");
}

ScrollTrigger.refresh();

// Timeline for the zoom section:
// - Section is pinned and fills the viewport.
// - First 100% of scroll inside: mask zooms (window opens).
// - Next 50%: section stays fully visible with no mask change.
const zoomTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".zoom-block",
        start: "top top",
        end: "150%", // 100% zoom + 50% hold
        scrub: true,
        pin: true,
    },
});

// Zoom-in phase (roughly first 2/3 of the timeline)
zoomTl.to(".mask-layer", {
    scale: 10,
    ease: "none",
    duration: 0.66,
});

// Hold phase (no property changes, just keeps section pinned)
zoomTl.to({}, {duration: 0.6});

// Base
// document.addEventListener('DOMContentLoaded', () => {
//     gsap.utils.toArray(".characters-card").forEach((el, i) => {
//         gsap.from(el, {
//             x: i % 2 === 0 ? -100 : 100,
//             opacity: 0,
//             duration: 1,
//             scrollTrigger: {
//                 trigger: el,
//                 start: "top 85%"
//             }
//         });
//     });
//
//     gsap.utils.toArray('.gallery-item').forEach((item, i) => {
//         const tl = gsap.timeline({
//             scrollTrigger: {
//                 trigger: item,
//                 start: "top 85%",
//                 toggleActions: "play none none none",
//             }
//         });
//
//         tl.fromTo(item, {
//             opacity: 0,
//             y: 100,
//             rotateX: -20,
//             rotateY: 20,
//             scale: 0.8
//         }, {
//             opacity: 1,
//             y: 0,
//             rotateX: 0,
//             rotateY: 0,
//             scale: 1,
//             duration: 1.2,
//             ease: "power3.out",
//             delay: Math.random() * 0.3 // случайная задержка
//         });
//
//         // Дополнительно: внутренняя анимация изображения
//         tl.fromTo(item.querySelector("img"), {
//             scale: 1.2,
//             rotate: 10
//         }, {
//             scale: 1,
//             rotate: 0,
//             duration: 1,
//             ease: "power2.out"
//         }, "<"); // "<" = одновременно с предыдущей
//     });
//
//     // Текст, который будет анимироваться
//     const text = "Berserk";
//
// // Получаем контейнер для текста
//     const container = document.getElementById("text-container");
//
//     let tl = gsap.timeline();
//
// // Разбиваем текст на отдельные буквы
//     text.split("").forEach(letter => {
//         const span = document.createElement("span");
//         span.classList.add("letter");
//         span.textContent = letter;
//         container.appendChild(span);
//     });
//
//     tl.fromTo(".header-list .item",
//         {
//             opacity: 0, // Ставим буквы изначально невидимыми
//             y: -50,      // Начальное положение буквы ниже, на 50px
//         },
//         {
//             duration: 0.8,
//             opacity: 1,  // Буквы становятся видимыми
//             y: 0,        // Буквы "поднимаются" на свои места
//             stagger: 0.2,  // Задержка между анимациями букв
//             ease: "power4.out",  // Плавное завершение анимации
//         });
//
//     tl.fromTo(".letter",
//         {
//             opacity: 0, // Ставим буквы изначально невидимыми
//         },
//         {
//             duration: 0.8,
//             opacity: 1,  // Буквы становятся видимыми
//             stagger: 0.2,  // Задержка между анимациями букв
//             ease: "power4.out",  // Плавное завершение анимации
//         });
//
//     tl.fromTo(".line",
//         {
//             opacity: 0, // Ставим буквы изначально невидимыми
//             width: 0
//         },
//         {
//             duration: 0.5,
//             opacity: 1,  // Буквы становятся видимыми
//             width: 150 + '%',
//             ease: "power4.out",  // Плавное завершение анимации
//         });
// })