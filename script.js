const internalLinks = document.querySelectorAll('a[href^="#"]');
const typewriter = document.querySelector(".typewriter");

internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

if (typewriter && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const text = typewriter.dataset.text || typewriter.textContent;
    let index = 0;

    typewriter.textContent = "";
    typewriter.classList.add("typing");

    const typeNextLetter = () => {
        if (index < text.length) {
            typewriter.textContent += text.charAt(index);
            index += 1;
            window.setTimeout(typeNextLetter, 135);
            return;
        }

        window.setTimeout(() => {
            typewriter.classList.remove("typing");
        }, 1400);
    };

    window.setTimeout(typeNextLetter, 350);
}
