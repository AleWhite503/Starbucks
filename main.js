const nav = document.getElementById("nav");
const abrir = document.getElementById("menu");
const navLinks = document.querySelectorAll(".nav__ a");
const imganimation = document.getElementById("mainCoffee");
const mainCoffee = document.getElementById("mainCoffee");
const order = document.querySelectorAll(".order");
const shadow = document.getElementById("shadow");
const xshadow = document.getElementById("close-shadow");

const now = new Date();

const receiptDate = document.getElementById("receipt-date");
const receiptTime = document.getElementById("receipt-time");

receiptDate.textContent = now.toLocaleDateString("en-US");
receiptTime.textContent = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
});

abrir.addEventListener("click", () => {
    nav.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
});

order.forEach(btn => {

    btn.addEventListener("click", () => {
        shadow.classList.add("active");
        document.body.classList.add("no-scroll");
        const card = btn.closest(".menu__card");

        const name = card.dataset.name;
        const price = card.dataset.price;
        const total = card.dataset.total

        document.querySelector("#receipt-name").textContent = name;

        document.querySelector("#receipt-price").textContent = `$${price}`;
        document.querySelector("#receipt-total").textContent = `$${total}`;



    });

});



xshadow.addEventListener("click", () => {
    shadow.classList.remove("active");
    document.body.classList.remove("no-scroll");
})

cerrar.addEventListener("click", () => {
    nav.classList.remove("active");
    document.body.classList.remove("no-scroll");
})

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        document.body.classList.remove("no-scroll");
    });
})

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

function changeCoffee(image) {

    imganimation.classList.add("changing");

    setTimeout(() => {

        mainCoffee.src = image;

        imganimation.classList.remove("changing");

    }, 300);

}




