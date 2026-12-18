
// =====================================
// EMAILJS SETTINGS
// =====================================

const EMAILJS_SERVICE_ID = "service_sy7ofuc";
const EMAILJS_TEMPLATE_ID = "template_sl05xvl";
const EMAILJS_PUBLIC_KEY = "Ie88blfMd-isWfiaQ";

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}

// =====================================
// SCREEN NAVIGATION
// =====================================

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const targetScreen = document.getElementById(screenId);

    if (targetScreen) {
        targetScreen.classList.add("active");
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

// =====================================
// FLOATING SAKURA PETALS
// =====================================

const particles = document.getElementById("particles");

function createPetal() {
    if (!particles) return;

    const petal = document.createElement("div");

    petal.className = "petal";
    petal.textContent = Math.random() > 0.5 ? "🌸" : "♥";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 18) + "px";
    petal.style.animationDuration = (6 + Math.random() * 6) + "s";

    particles.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 12000);
}

setInterval(createPetal, 450);

// =====================================
// OPENING ENVELOPE
// =====================================

const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

let envelopeOpened = false;

function openEnvelope() {
    if (envelopeOpened) return;

    envelopeOpened = true;

    envelope.classList.add("open");
    openBtn.disabled = true;
    openBtn.textContent = "Opening your letter... ♡";

    setTimeout(() => {
        showScreen("question");
    }, 1300);
}

envelope.addEventListener("click", openEnvelope);
openBtn.addEventListener("click", openEnvelope);

// =====================================
// NO BUTTON
// =====================================

const noBtn = document.getElementById("noBtn");

function moveNoButton() {
    const maxX = Math.max(
        10,
        window.innerWidth - noBtn.offsetWidth - 20
    );

    const maxY = Math.max(
        10,
        window.innerHeight - noBtn.offsetHeight - 20
    );

    noBtn.style.position = "fixed";
    noBtn.style.zIndex = "20";
    noBtn.style.left = Math.random() * (maxX - 10) + 10 + "px";
    noBtn.style.top = Math.random() * (maxY - 10) + 10 + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", function(event) {
    event.preventDefault();
    moveNoButton();
});

// =====================================
// HEART EXPLOSION
// =====================================

function heartExplosion() {
    for (let i = 0; i < 35; i++) {
        const heart = document.createElement("div");

        heart.className = "petal";
        heart.textContent = Math.random() > 0.5 ? "💗" : "💕";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.animationDuration = "3s";

        particles.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3500);
    }
}

// =====================================
// YES BUTTON
// =====================================

const yesBtn = document.getElementById("yesBtn");

yesBtn.addEventListener("click", function() {
    showScreen("celebration");
    heartExplosion();
});

// =====================================
// CONTINUE TO QUESTIONNAIRE
// =====================================

const letterBtn = document.getElementById("letterBtn");

letterBtn.addEventListener("click", function() {
    showScreen("questionnaire");
});

// =====================================
// LOVE LETTER MESSAGE
// =====================================

const loveMessage = `Thank you for coming into my life.

I hope that you will be the last boy I will ever love.
I promise to care for you, love you, and support you.
I've made my decision, and my answer is YES!!♡♡
I guess it's time to finally call you mine.

Thank you for choosing me.
I hope we create lots of beautiful memories together.
Paabutin natin ng years, walang sukuan, walang iwanan.
If you have problem just tell me lang ha, so we can talk about it.
Huwag mo na po akong iwanan ha:>>

I love you sooooo much Babeeee! ♡`;

// =====================================
// TYPEWRITER ANIMATION
// =====================================

const typedMessage = document.getElementById("typedMessage");

let typingTimer = null;

function startTyping() {
    typedMessage.textContent = "";

    if (typingTimer) {
        clearTimeout(typingTimer);
    }

    let index = 0;

    function typeNext() {
        if (index < loveMessage.length) {
            typedMessage.textContent += loveMessage.charAt(index);
            index++;

            typingTimer = setTimeout(typeNext, 40);
        } else {
            typingTimer = null;
        }
    }

    typeNext();
}

// =====================================
// EMAILJS QUESTIONNAIRE
// =====================================

const promiseForm = document.getElementById("promiseForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

promiseForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!promiseForm.reportValidity()) {
        return;
    }

    if (typeof emailjs === "undefined") {
        formStatus.textContent =
            "Email service could not load. Please refresh and try again.";

        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending your answers... 💗";
    formStatus.textContent = "Please wait while your answers are being sent...";

    try {
        await emailjs.sendForm(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            promiseForm
        );

        formStatus.textContent = "Your answers were sent successfully! ♡";

        alert("Your answers were sent successfully! 💗");

        promiseForm.reset();

        showScreen("loveLetter");
        startTyping();

    } catch (error) {
        console.error("EmailJS error:", error);

        formStatus.textContent =
            "Something went wrong. Please check your internet connection and EmailJS settings.";

        alert(
            "Something went wrong while sending your answers. Please check your internet connection and EmailJS settings, then try again."
        );

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send My Answers ♡";
    }
});
