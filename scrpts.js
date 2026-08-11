// ===============================
// Sticky Header
// ===============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    header.classList.toggle("sticky", window.scrollY > 80);

});

// ===============================
// Smooth Scroll Navigation
// ===============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            window.scrollTo({

                top: target.offsetTop - 70,

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 200;

        const sectionHeight = section.offsetHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

// ===============================
// Typing Effect
// ===============================

const typingElement = document.querySelector(".typing-text");

const words = [

    "Python Full Stack Developer",

    "Django Developer",

    "Frontend Developer",

    "Backend Developer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect(){

    if(!typingElement) return;

    const currentWord = words[wordIndex];

    if(!deleting){

        typingElement.textContent = currentWord.substring(0,charIndex++);

        if(charIndex > currentWord.length){

            deleting = true;

            setTimeout(typingEffect,1200);

            return;

        }

    }else{

        typingElement.textContent = currentWord.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typingEffect,deleting ? 50 : 100);

}

typingEffect();

// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(

".skill-card,.project-box,.education-box,.about-content,.contact form,.info-box"

);

function reveal(){

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 120){

            el.style.opacity = "1";

            el.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity = "0";

    el.style.transform = "translateY(40px)";

    el.style.transition = ".8s ease";

});

window.addEventListener("scroll",reveal);

reveal();

// ===============================
// Image Hover Effect
// ===============================

const profile = document.querySelector(".home-image img");

if(profile){

    profile.addEventListener("mouseenter",()=>{

        profile.style.transform="scale(1.08) rotate(3deg)";

    });

    profile.addEventListener("mouseleave",()=>{

        profile.style.transform="scale(1) rotate(0deg)";

    });

}

// ===============================
// Contact Form
// ===============================

const form = document.querySelector(".contact form");

if(form){

    form.addEventListener("submit",function(e){

        e.preventDefault();

        alert("Thank you! Your message has been sent successfully.");

        form.reset();

    });

}

// ===============================
// Back To Top Button
// ===============================

const topButton = document.querySelector(".top");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        topButton.style.opacity = "1";

        topButton.style.pointerEvents = "auto";

    }else{

        topButton.style.opacity = "0";

        topButton.style.pointerEvents = "none";

    }

});

// ===============================
// Footer Year
// ===============================

const footer = document.querySelector(".footer-content p:last-child");

if(footer){

    footer.innerHTML =
    `© ${new Date().getFullYear()} Anusha Gosu | All Rights Reserved`;

}