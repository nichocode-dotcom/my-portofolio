const toggleDark = document.getElementById("toggleDark");
const body = document.body;

window.addEventListener("DOMContentLoaded", () => {
    body.classList.add("light");
    toggleDark.textContent = "☀️";
});

toggleDark.addEventListener("click", () => {
    body.classList.toggle("light");
    
    if (body.classList.contains("light")) {
        toggleDark.textContent = "☀️"; 
    } else {
        toggleDark.textContent = "🌙"; 
    }
});

document.getElementById("contactBtn").addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

const projectsGrid = document.getElementById("projectsGrid");
const scrollLeft = document.getElementById("scrollLeft");
const scrollRight = document.getElementById("scrollRight");

if (scrollLeft && scrollRight && projectsGrid) {
    scrollLeft.addEventListener("click", () => {
        projectsGrid.scrollBy({ left: -350, behavior: "smooth" });
    });

    scrollRight.addEventListener("click", () => {
        projectsGrid.scrollBy({ left: 350, behavior: "smooth" });
    });
}