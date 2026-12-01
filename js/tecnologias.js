function iniciarTecnologias() {
    const tecnologias = [
        { icon: "python", nombre: "Python" },
        { icon: "java", nombre: "Java" },
        { icon: "html5", nombre: "HTML" },
        { icon: "css3", nombre: "CSS" },
        { icon: "javascript", nombre: "JavaScript" },
        { icon: "mongodb", nombre: "MongoDB" },
        { icon: "mysql", nombre: "MySQL" },
        { icon: "postgresql", nombre: "PostgreSQL" },
        { icon: "nodejs", nombre: "Node.js" }
    ];


    function cargarTecnologias(){
        const track = document.getElementById("techTrack");
        let html = "";

        tecnologias.forEach(tech => {
            html += crearTarjeta(tech);
        });

        track.innerHTML = html + html;
        [...track.children].slice(tecnologias.length).forEach(card => card.setAttribute("aria-hidden", "true"));
    }


    function crearTarjeta(techAUsar){
        return `
                <div class = "tech-card">
                    <i class="devicon-${techAUsar.icon}-plain colored"></i>
                    <span> ${techAUsar.nombre}</span>
                    ${techAUsar.badge ? `<span class="badge">${techAUsar.badge}</span>` : "" }
                </div>
            `;
    }




    cargarTecnologias();
}
