 
/* =====================================
   1. BIRTHDAY EVENT DETAILS
===================================== */

// 9 December 2026, 7:00 PM
// Uses the visitor's local time.

const eventDate = new Date(2026, 11, 9, 19, 0, 0);


/* =====================================
   2. HELPER FUNCTION
===================================== */

function getElement(id) {
    return document.getElementById(id);
}


/* =====================================
   3. COUNTDOWN TIMER
===================================== */

function updateCountdown() {

    const now = Date.now();
    let difference = eventDate.getTime() - now;

    const days = getElement("days");
    const hours = getElement("hours");
    const minutes = getElement("minutes");
    const seconds = getElement("seconds");
    const message = getElement("countdownMessage");

    if (!days || !hours || !minutes || !seconds) {
        return;
    }

    if (difference <= 0) {

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        if (message) {
            message.textContent =
                "The celebration time is here! Happy Birthday! 🎂";
        }

        return;
    }

    const d = Math.floor(difference / 86400000);

    difference %= 86400000;

    const h = Math.floor(difference / 3600000);

    difference %= 3600000;

    const m = Math.floor(difference / 60000);

    const s = Math.floor((difference % 60000) / 1000);

    days.textContent = String(d).padStart(2, "0");

    hours.textContent = String(h).padStart(2, "0");

    minutes.textContent = String(m).padStart(2, "0");

    seconds.textContent = String(s).padStart(2, "0");
}


// Start countdown
updateCountdown();

setInterval(updateCountdown, 1000);


/* =====================================
   4. FLOATING HEARTS ANIMATION
===================================== */

const heartsContainer = getElement("hearts");

function createHeart() {

    if (!heartsContainer) {
        return;
    }

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = [
        "✨",
        "✦",
        "💕",
        "❤️",
        "🌟"
    ][Math.floor(Math.random() * 5)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heart.style.color = "#e7c779";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}


// Create floating decorations
setInterval(createHeart, 700);


/* =====================================
   5. OPEN BIRTHDAY SURPRISE
===================================== */

function openSurprise() {

    const invitation = getElement("invitation");

    if (invitation) {

        invitation.scrollIntoView({
            behavior: "smooth"
        });

    }

    createCelebration();
}


/* =====================================
   6. BACKGROUND BIRTHDAY MUSIC
===================================== */

const music = getElement("birthdayMusic");

function toggleMusic() {

    const button = getElement("musicBtn");

    if (!music || !button) {
        return;
    }

    if (music.paused) {

        music.play().then(() => {

            button.innerHTML = "⏸ Pause Music";

        }).catch(() => {

            button.innerHTML = "🎵 Try Again";

            showToast(
                "Please check that music.mp3.mp3 is in your website folder."
            );

        });

    } else {

        music.pause();

        button.innerHTML = "🎵 Play Music";

    }
}


/* =====================================
   7. COPY INVITATION
===================================== */

const invitationText =
    "You're invited to Sanskriti's Birthday! " +
    "Date: Wednesday, 9 December 2026. " +
    "Time: 7:00 PM onwards. " +
    "Venue: Dream Valley Enchante, H-6, 1804. " +
    "We hope to see you there! ❤️";


async function copyInvitation() {

    try {

        await navigator.clipboard.writeText(invitationText);

        showToast("Invitation details copied successfully! ✨");

    } catch (error) {

        // Fallback for browsers where clipboard access is unavailable

        const textArea = document.createElement("textarea");

        textArea.value = invitationText;

        textArea.style.position = "fixed";
        textArea.style.opacity = "0";

        document.body.appendChild(textArea);

        textArea.select();

        try {

            const copied = document.execCommand("copy");

            if (copied) {
                showToast("Invitation copied successfully! ✨");
            } else {
                showToast("Please copy the invitation manually.");
            }

        } catch (copyError) {

            showToast("Please copy the invitation manually.");

        }

        textArea.remove();

    }
}


/* =====================================
   8. BLOW BIRTHDAY CANDLES
===================================== */

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) {
        return;
    }

    candlesBlown = true;

    const flame = getElement("flame");

    const cakeMessage = getElement("cakeMessage");

    if (flame) {

        flame.style.display = "none";

    }

    if (cakeMessage) {

        cakeMessage.innerHTML =
            "✨ Your wish is on its way! May all your dreams come true! ❤️";

    }

    createCelebration();

}


/* =====================================
   9. FINAL BIRTHDAY SURPRISE
===================================== */

function finalSurprise() {

    const finalMessage = getElement("finalMessage");

    if (finalMessage) {

        finalMessage.innerHTML =
            "Happy Birthday, Sanskriti! ❤️🎂";

    }

    createCelebration();

    // Scroll to the birthday message
    if (finalMessage) {

        finalMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

}


/* =====================================
   10. TOAST NOTIFICATION
===================================== */

function showToast(message) {

    const toast = getElement("toast");

    if (!toast) {
        return;
    }

    toast.textContent = message;

    toast.style.display = "block";

    if (showToast.timeout) {
        clearTimeout(showToast.timeout);
    }

    showToast.timeout = setTimeout(() => {

        toast.style.display = "none";

    }, 3000);

}


/* =====================================
   11. GOLDEN CONFETTI CELEBRATION
===================================== */

function createCelebration() {

    const symbols = [
        "✦",
        "✧",
        "❖",
        "★",
        "✺",
        "✨",
        "💛"
    ];

    const colors = [
        "#e7c779",
        "#fff0bd",
        "#b78b3b",
        "#ffffff"
    ];

    for (let i = 0; i < 45; i++) {

        const spark = document.createElement("span");

        spark.className = "spark";

        spark.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        spark.style.left = Math.random() * 100 + "vw";

        spark.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        spark.style.fontSize =
            (12 + Math.random() * 20) + "px";

        spark.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(spark);

        setTimeout(() => {

            spark.remove();

        }, 7500);

    }

}


/* =====================================
   12. INITIAL CELEBRATION
===================================== */

// Small golden celebration when the website opens

window.addEventListener("load", () => {

    setTimeout(() => {

        createCelebration();

    }, 700);

});
