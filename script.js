
document.body.classList.add("loading");

const loader = document.querySelector("#loader");
const site = document.querySelector("#site");
const progressFill = document.querySelector("#progressFill");
const progressNumber = document.querySelector("#progressNumber");

let progress = 0;

const loadingInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 2;

    if (progress >= 100) {
        progress = 100;
        clearInterval(loadingInterval);

        progressFill.style.width = "100%";
        progressNumber.textContent = "100%";

        setTimeout(() => {
            loader.classList.add("hide");
            site.classList.add("ready");
            document.body.classList.remove("loading");
        }, 450);
    } else {
        progressFill.style.width = progress + "%";
        progressNumber.textContent = progress + "%";
    }
}, 65);

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("show");
    menu.textContent = nav.classList.contains("show") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("show");
        menu.textContent = "☰";
    });
});

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".game-card");

function filterGames(category) {
    filters.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === category
        );
    });

    cards.forEach(card => {
        const match = category === "all" ||
            card.dataset.category === category;

        card.classList.toggle("hide", !match);

        if (match) {
            card.animate([
                {
                    opacity: 0,
                    transform: "translateY(35px) scale(.95)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0) scale(1)"
                }
            ], {
                duration: 500,
                easing: "cubic-bezier(.16,1,.3,1)"
            });
        }
    });
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        filterGames(button.dataset.filter);
    });
});

document.querySelectorAll("[data-jump]").forEach(link => {
    link.addEventListener("click", () => {
        filterGames(link.dataset.jump);
    });
});

document.querySelectorAll(".game-save").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("liked");
        button.textContent = button.classList.contains("liked")
            ? "♥"
            : "♡";
    });
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".intro, .games-heading, .game-card, .categories, .poster, .statistics, .news, .community, .final-section"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

document.querySelectorAll(".game-card").forEach(card => {
    card.addEventListener("mousemove", event => {
        if (window.innerWidth < 700) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = (y - rect.height / 2) / 30;
        const rotateY = (rect.width / 2 - x) / 30;

        card.style.transform =
            `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(900px) rotateX(0) rotateY(0)";
    });
});

const cursorGlow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", event => {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
    cursorGlow.style.opacity = "1";
});

document.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
});

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage = maxScroll > 0
        ? (scrollTop / maxScroll) * 100
        : 0;

    document.querySelector(".scroll-progress").style.width =
        percentage + "%";
});

document.querySelectorAll("a, button").forEach(element => {
    element.addEventListener("click", event => {
        const rect = element.getBoundingClientRect();

        const ripple = document.createElement("span");
        const size = Math.max(rect.width, rect.height);

        ripple.className = "ripple";
        ripple.style.width = size + "px";
        ripple.style.height = size + "px";
        ripple.style.left =
            event.clientX - rect.left - size / 2 + "px";
        ripple.style.top =
            event.clientY - rect.top - size / 2 + "px";

        element.style.position = "relative";
        element.style.overflow = "hidden";
        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 650);
    });
});

const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const number = entry.target;
        const target = Number(number.dataset.count);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 60));

        const counter = setInterval(() => {
            current += step;

            if (current >= target) {
                current = target;
                clearInterval(counter);
            }

            number.textContent = current.toLocaleString("en-US") +
                (target === 1000 ? "+" : target === 500 ? "+" : "");
        }, 25);

        statObserver.unobserve(number);
    });
}, {
    threshold: 0.5
});

document.querySelectorAll(".stat-grid strong").forEach(number => {
    statObserver.observe(number);
});

const hero = document.querySelector(".hero");
const heroTitle = document.querySelector(".hero-title");

hero.addEventListener("mousemove", event => {
    if (window.innerWidth < 700) return;

    const x = (event.clientX / window.innerWidth - .5) * 12;
    const y = (event.clientY / window.innerHeight - .5) * 12;

    heroTitle.style.transform =
        `translate(${x}px, calc(-50% + ${y}px))`;
});

hero.addEventListener("mouseleave", () => {
    heroTitle.style.transform = "translateY(-50%)";
});
