document.addEventListener("click", (e) => {
    const card = e.target.closest(".img-card");
    if (!card) return;

    const url = card.dataset.url;
    if (url) {
        window.location.href = url;
    }
    else {
        alert("Ne postoji stranica o psu")
    }
});
