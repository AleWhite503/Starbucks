const nav = document.getElementById("nav");
const abrir = document.getElementById("menu");
const navLinks = document.querySelectorAll(".nav__ a");
const mainCoffee = document.getElementById("mainCoffee");


abrir.addEventListener("click", () => {
    nav.classList.toggle("active");
});

cerrar.addEventListener("click", () => {
    nav.classList.remove("active");
})

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

function changeCoffee(image) {
    mainCoffee.src = image;
}

