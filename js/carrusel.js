function iniciarCarrusel() {
    const carouselRequests = new WeakMap();
    async function moverCarrusel(idCarrusel, direccion) {
        const carrusel = document.getElementById(idCarrusel);
        const imagenes = carrusel.querySelectorAll("img");
        const dotsContainer = carrusel.parentElement.querySelector(".carousel-dots");
        const dots = dotsContainer.querySelectorAll(".dot");

        const current = [...imagenes].findIndex(img => img.classList.contains("active"));
        const previousRequest = carouselRequests.get(carrusel);
        const next = ((previousRequest?.index ?? current) + direccion + imagenes.length) % imagenes.length;
        const request = { index: next };
        carouselRequests.set(carrusel, request);
        // Keep the current capture until its replacement is loaded and decoded.
        imagenes[next].loading = "eager";
        try {
            if (imagenes[next].decode) await imagenes[next].decode();
            else if (!imagenes[next].complete || !imagenes[next].naturalWidth) return;
        } catch {
            if (carouselRequests.get(carrusel) === request) carouselRequests.delete(carrusel);
            return;
        }
        if (carouselRequests.get(carrusel) !== request) return;
        imagenes.forEach((image, index) => {
            image.classList.toggle("active", index === next);
            image.setAttribute("aria-hidden", String(index !== next));
            dots[index].classList.toggle("active", index === next);
        });
        carouselRequests.delete(carrusel);
    }

    document.querySelectorAll(".carousel img").forEach(image => {
        image.setAttribute("aria-hidden", String(!image.classList.contains("active")));
    });


    // Mantiene la conexi?n con los botones del HTML.
    window.moverCarrusel = moverCarrusel;
}
