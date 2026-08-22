// ========================================
// SIMPLE SCROLL REVEAL ANIMATION
// ========================================

const cards = document.querySelectorAll(
    ".timeline-card, .love-card, .special-love, .letter"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";
            }

        });

    },
    {
        threshold: 0.15
    }
);


// Initial state

cards.forEach((card) => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(40px)";

    card.style.transition =
        "all 0.8s ease";

    observer.observe(card);

});