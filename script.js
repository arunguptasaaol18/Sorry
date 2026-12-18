
function nextPage(pageNumber) {
    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    document.getElementById("page" + pageNumber)
        .classList.add("active");

    // Start page from top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Floating heart animation
function createHeart() {
    const container = document.getElementById("hearts");

    const heart = document.createElement("div");
    heart.classList.add("heart");

    const emojis = ["❤️", "💗", "💕", "💖", "🥺", "🫂"];

    heart.innerHTML = emojis[
        Math.floor(Math.random() * emojis.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    const duration = 4 + Math.random() * 4;
    heart.style.animationDuration = duration + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Create hearts continuously
setInterval(createHeart, 450);

// Final hug button
function showLove() {
    const message = document.getElementById("hugMessage");

    message.innerHTML =
        "Sending you the biggest virtual hug! 🫂❤️🥺";

    // Extra hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 100);
    }
}
