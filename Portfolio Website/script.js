// ================= THEME =================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("light")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});


// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");

const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


// Close menu after clicking a link

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


// ================= PROJECT FILTER =================

const filters = document.querySelectorAll(".filter");

const projects = document.querySelectorAll(".project-card");


filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter = button.dataset.filter;


        projects.forEach(project => {

            if (filter === "all") {

                project.style.display = "block";

            }

            else if (project.dataset.category.includes(filter)) {

                project.style.display = "block";

            }

            else {

                project.style.display = "none";

            }

        });

    });

});


// ================= COUNTER ANIMATION =================

const counters = document.querySelectorAll("[data-target]");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 40));


            const updateCounter = () => {

                current += increment;

                if (current >= target) {

                    counter.textContent = target + (target >= 60 ? "+" : "");

                    return;

                }

                counter.textContent = current;

                requestAnimationFrame(updateCounter);

            };


            updateCounter();

            observer.unobserve(counter);

        }

    });

});


counters.forEach(counter => {

    observer.observe(counter);

});


// ================= ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".navbar nav a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.style.color = "";

        if (link.getAttribute("href") === "#" + current) {

            link.style.color = "#9b87ff";

        }

    });

});