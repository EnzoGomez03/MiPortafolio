function iniciarNavegacion() {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinks = document.getElementById("navLinks");

    function cambiarMenu(abierto) {
        hamburgerBtn.classList.toggle("active", abierto);
        navLinks.classList.toggle("active", abierto);
        hamburgerBtn.setAttribute("aria-expanded", String(abierto));
        hamburgerBtn.setAttribute("aria-label", abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    }

    hamburgerBtn.addEventListener("click", () => cambiarMenu(!navLinks.classList.contains("active")));
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navLinks.classList.contains("active")) {
            cambiarMenu(false);
            hamburgerBtn.focus();
        }
    });
    document.addEventListener("click", event => {
        if (!event.target.closest(".navbar")) cambiarMenu(false);
    });
    window.matchMedia("(max-width: 768px)").addEventListener("change", () => cambiarMenu(false));

    // Cierra el menú automáticamente al tocar un link
    navLinks.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            cambiarMenu(false);
        });
    });


    if ("IntersectionObserver" in window) {
        const links = [...navLinks.querySelectorAll(".nav-link")];
        const sections = [...document.querySelectorAll("section[id]")];
        function actualizarNavegacion() {
            const marker = window.innerHeight * .35;
            const current = sections.filter(section => section.getBoundingClientRect().top <= marker).pop();
            links.forEach(link => {
                const active = !!current && link.hash === `#${current.id}`;
                link.classList.toggle("is-current", active);
                if (active) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });
        }
        // Una franja de lectura activa las secciones sin cálculos en cada evento de scroll.
        const navigationObserver = new IntersectionObserver(actualizarNavegacion, { rootMargin: "-34% 0px -65% 0px" });
        sections.forEach(section => navigationObserver.observe(section));
        actualizarNavegacion();
    }
}
