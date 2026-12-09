/* =========================================================
   1. Descarga de CV (abre en nueva pestaña + descarga)
   ========================================================= */
const RUTA_CV = "Plus/CV_Juan Sebastian Garcia.pdf";
const NOMBRE_CV = "CV_Juan Sebastian Garcia.pdf";

function descargarCV() {
    const enlace = document.createElement("a");
    enlace.href = RUTA_CV;
    enlace.download = NOMBRE_CV;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
}

const btnDescargarCV = document.getElementById("btnDescargarCV");
if (btnDescargarCV) {
    btnDescargarCV.addEventListener("click", descargarCV);
}


/* =========================================================
   2. Cambio de idioma (Español / Inglés)
   ========================================================= */
const TRADUCCIONES = {
    es: {
        titulo_pagina: "Sebastián García | Portafolio",
        nav_sobre_mi: "Sobre mí",
        nav_habilidades: "Habilidades",
        nav_servicios: "Servicios",
        nav_proyectos: "Proyectos",
        nav_contacto: "Contacto",
        btn_cv: "Descargar CV",

        hero_etiqueta: "INGENIERO DE SISTEMAS",
        hero_titulo: "Hola, soy Sebastián García",
        hero_subtitulo: "Ingeniero de Sistemas | Full-Stack Developer | Cloud-Focused Builder",
        hero_desc: "Desarrollo arquitectura backend, frontend y soluciones en la nube pensadas para crecer sin fricción, combinando buenas prácticas de ingeniería, automatización y bases sólidas para sistemas impulsados por datos",
        btn_proyectos: "Ver Proyectos",

        sec_sobre_sub: "PERFIL",
        sec_sobre_tit: "Sobre Mí",
        sobre_p1: "Soy estudiante de Ingeniería de Sistemas y desarrollador enfocado en soluciones de software, apasionado por la tecnología y el aprendizaje continuo. Actualmente, combino el desarrollo backend con mi crecimiento en Cloud Computing, fortaleciendo mis conocimientos en arquitectura en la nube, infraestructura, automatización y mejores prácticas para diseñar sistemas escalables y confiables.",
        sobre_p2: "A largo plazo, planeo especializarme en Machine Learning e Inteligencia Artificial, combinando la infraestructura en la nube con soluciones basadas en datos para construir sistemas inteligentes que resuelvan problemas del mundo real.",
        sobre_p3: "Me motiva asumir nuevos retos, trabajar en equipo y aprender constantemente. Actualmente, estoy abierto a oportunidades de nivel inicial (entry-level), pasantías o mi primer rol en Desarrollo Backend, así como a proyectos colaborativos en Cloud Computing, DevOps, Machine Learning e Inteligencia Artificial.",

        sec_hab_sub: "STACK TÉCNICO",
        sec_hab_tit: "Habilidades",
        hab_back_tit: "Lenguajes y Backend",
        hab_back_desc: "Programación orientada a objetos, lógica de negocio, estructuras de datos y servicios web.",
        hab_front_tit: "Web y Frontend",
        hab_front_desc: "Construcción de interfaces limpias, diseño responsivo e interactividad en el navegador.",
        hab_cloud_tit: "Cloud y Seguridad",
        hab_cloud_desc: "Arquitectura esencial en la nube, fundamentos de redes y defensa de sistemas.",

        sec_cert_tit: "Certificaciones",
        cert_ver: "Ver credencial",

        sec_serv_sub: "CAPACIDADES",
        sec_serv_tit: "Servicios",
        serv1_tit: "Backend Development",
        serv1_desc: "Desarrollo de lógica de negocio, estructuración de datos y servicios web organizados en Java. Busco construir código limpio, mantenible y bien fundamentado.",
        serv2_tit: "Cloud Essentials",
        serv2_desc: "Comprensión y aplicación de arquitectura en la nube, buenas prácticas de seguridad, entornos Linux/contenedores e infraestructura escalable sobre AWS, apoyando despliegues confiables y automatizados.",
        serv3_tit: "Full-Stack Web",
        serv3_desc: "Creación de sitios y aplicaciones web responsivas que conectan interfaces claras en el navegador con la lógica y los datos del sistema. Ideal para dar vida a productos web completos.",

        sec_proy_sub: "TRABAJOS",
        sec_proy_tit: "Proyectos",
        proy1_tit: "Pasión Viajera — Agencia de Viajes",
        proy1_desc: "Sitio web de agencia de viajes con catálogo de destinos, sección institucional y flujo interactivo.",
        proy2_tit: "Sistemas y Prácticas en Java",
        proy2_desc: "Ejercicios y módulos aplicando encapsulamiento, herencia, polimorfismo, arreglos y manejo de datos.",

        sec_cont_sub: "CANAL DIRECTO",
        sec_cont_tit: "Contáctame",
        cont_desc: "¿Tienes una oportunidad laboral, un proyecto tecnológico o simplemente quieres conectar? Estoy abierto a conversar.",
        cont_email: "Email",
        cont_ubicacion: "Ubicación",
        cont_ciudad: "Bogotá, Colombia",

        pie_carrera: "Ingeniería de Sistemas"
    },

    en: {
        titulo_pagina: "Sebastián García | Portfolio",
        nav_sobre_mi: "About me",
        nav_habilidades: "Skills",
        nav_servicios: "Services",
        nav_proyectos: "Projects",
        nav_contacto: "Contact",
        btn_cv: "Download CV",

        hero_etiqueta: "SYSTEMS ENGINEER",
        hero_titulo: "Hi, I'm Sebastián García",
        hero_subtitulo: "Systems Engineer | Full-Stack Developer | Cloud-Focused Builder",
        hero_desc: "I build backend architecture, frontend interfaces, and cloud solutions designed to scale without friction, combining engineering best practices, automation, and solid foundations for data-driven systems",
        btn_proyectos: "View Projects",

        sec_sobre_sub: "PROFILE",
        sec_sobre_tit: "About Me",
        sobre_p1: "I am a Systems Engineering student and developer focused on software solutions, passionate about technology and continuous learning. Currently, I combine backend development with my growth in Cloud Computing, strengthening my knowledge in cloud architecture, infrastructure, automation, and best practices to design scalable and reliable systems.",
        sobre_p2: "In the long term, I plan to specialize in Machine Learning and Artificial Intelligence, combining cloud infrastructure with data-driven solutions to build intelligent systems that solve real-world problems.",
        sobre_p3: "I am motivated by taking on new challenges, working in teams, and learning constantly. Currently, I am open to entry-level opportunities, internships, or my first role in Backend Development, as well as collaborative projects in Cloud Computing, DevOps, Machine Learning, and Artificial Intelligence.",

        sec_hab_sub: "TECH STACK",
        sec_hab_tit: "Skills",
        hab_back_tit: "Languages & Backend",
        hab_back_desc: "Object-oriented programming, business logic, data structures, and web services.",
        hab_front_tit: "Web & Frontend",
        hab_front_desc: "Building clean interfaces, responsive design, and browser interactivity.",
        hab_cloud_tit: "Cloud & Security",
        hab_cloud_desc: "Core cloud architecture, networking fundamentals, and system defense.",

        sec_cert_tit: "Certifications",
        cert_ver: "View credential",

        sec_serv_sub: "CAPABILITIES",
        sec_serv_tit: "Services",
        serv1_tit: "Backend Development",
        serv1_desc: "Development of business logic, data structuring, and organized web services in Java. Focused on writing clean, maintainable, and well-structured code.",
        serv2_tit: "Cloud Essentials",
        serv2_desc: "Understanding and applying cloud architecture, security best practices, Linux/container environments, and scalable infrastructure on AWS, supporting reliable and automated deployments.",
        serv3_tit: "Full-Stack Web",
        serv3_desc: "Creation of responsive websites and web applications that connect clear browser interfaces with system logic and data. Ideal for bringing complete web products to life.",

        sec_proy_sub: "WORK",
        sec_proy_tit: "Projects",
        proy1_tit: "Pasión Viajera — Travel Agency",
        proy1_desc: "Travel agency website featuring a destination catalog, institutional section, and interactive flow.",
        proy2_tit: "Java Systems & Practice",
        proy2_desc: "Exercises and modules applying encapsulation, inheritance, polymorphism, arrays, and data handling.",

        sec_cont_sub: "DIRECT CHANNEL",
        sec_cont_tit: "Contact Me",
        cont_desc: "Do you have a job opportunity, a tech project, or just want to connect? I'm open to chat.",
        cont_email: "Email",
        cont_ubicacion: "Location",
        cont_ciudad: "Bogotá, Colombia",

        pie_carrera: "Systems Engineering"
    }
};

const btnIdioma = document.getElementById("btnIdioma");
let idiomaActual = localStorage.getItem("idiomaPortafolio") || "es";

function aplicarIdioma(idioma) {
    idiomaActual = TRADUCCIONES[idioma] ? idioma : "es";
    localStorage.setItem("idiomaPortafolio", idiomaActual);
    document.documentElement.lang = idiomaActual;

    const diccionario = TRADUCCIONES[idiomaActual];
    if (diccionario.titulo_pagina) {
        document.title = diccionario.titulo_pagina;
    }

    document.querySelectorAll("[data-i18n]").forEach((elemento) => {
        const clave = elemento.getAttribute("data-i18n");
        if (diccionario[clave]) {
            elemento.textContent = diccionario[clave];
        }
    });

    if (btnIdioma) {
        btnIdioma.textContent = idiomaActual === "es" ? "EN" : "ES";
        btnIdioma.setAttribute(
            "aria-label",
            idiomaActual === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish"
        );
    }
}

if (btnIdioma) {
    btnIdioma.addEventListener("click", () => {
        aplicarIdioma(idiomaActual === "es" ? "en" : "es");
    });
}

aplicarIdioma(idiomaActual);