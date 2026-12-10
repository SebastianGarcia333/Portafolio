// Descarga del CV: el enlace ya lo abre en otra pestaña y aquí además se fuerza la descarga
const botonCV = document.getElementById("botonCV");

botonCV.addEventListener("click", () => {
    const enlace = document.createElement("a");
    enlace.href = botonCV.getAttribute("href");
    enlace.download = "";
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
});


// Textos de la página en cada idioma. Cada clave coincide con un atributo data-texto del HTML
const TRADUCCIONES = {
    es: {
        titulo_pagina: "Sebastián García | Portafolio",
        nav_sobre_mi: "Sobre mí",
        nav_habilidades: "Habilidades",
        nav_servicios: "Servicios",
        nav_proyectos: "Proyectos",
        nav_contacto: "Contacto",
        boton_cv: "Descargar CV",

        inicio_etiqueta: "INGENIERO DE SISTEMAS",
        inicio_titulo: "Hola, soy Sebastián García",
        inicio_subtitulo: "Ingeniero de Sistemas | Full-Stack Developer | Cloud-Focused Builder",
        inicio_descripcion: "Desarrollo arquitectura backend, frontend y soluciones en la nube pensadas para crecer sin fricción, combinando buenas prácticas de ingeniería, automatización y bases sólidas para sistemas impulsados por datos",
        boton_proyectos: "Ver Proyectos",

        sobre_mi_subtitulo: "PERFIL",
        sobre_mi_titulo: "Sobre Mí",
        sobre_mi_p1: "Soy estudiante de Ingeniería de Sistemas y desarrollador enfocado en soluciones de software, apasionado por la tecnología y el aprendizaje continuo. Actualmente, combino el desarrollo backend con mi crecimiento en Cloud Computing, fortaleciendo mis conocimientos en arquitectura en la nube, infraestructura, automatización y mejores prácticas para diseñar sistemas escalables y confiables.",
        sobre_mi_p2: "A largo plazo, planeo especializarme en Machine Learning e Inteligencia Artificial, combinando la infraestructura en la nube con soluciones basadas en datos para construir sistemas inteligentes que resuelvan problemas del mundo real.",
        sobre_mi_p3: "Me motiva asumir nuevos retos, trabajar en equipo y aprender constantemente. Actualmente, estoy abierto a oportunidades de nivel inicial (entry-level), pasantías o mi primer rol en Desarrollo Backend, así como a proyectos colaborativos en Cloud Computing, DevOps, Machine Learning e Inteligencia Artificial.",

        educacion_titulo: "Formación Académica y Educación",
        edu1_titulo: "Ingeniero de sistemas.",
        edu1_institucion: "Universidad EAN",
        edu1_estado: "5.º semestre · En curso",
        edu1_descripcion: "Desarrollo de software, arquitectura de sistemas, bases de datos y redes, complementado con Cloud Computing, bases de Machine Learning, Inteligencia Artificial y enfoque en emprendimiento e innovación.",
        edu2_titulo: "Desarrollador Full-Stack/Java",
        edu2_institucion: "Generation Colombia",
        edu2_estado: "Diciembre de 2026",
        edu2_descripcion: "Programa intensivo de desarrollo Full-Stack enfocado en Java, programación orientada a objetos, lógica backend, bases de datos y construcción de aplicaciones web modernas.",
        edu3_titulo: "Técnico en sistemas",
        edu3_institucion: "Servicio Nacional de Aprendizaje (SENA)",
        edu3_estado: "Noviembre de 2024",
        edu3_descripcion: "Formación técnica orientada a redes y telecomunicaciones, abarcando implementación de redes físicas de datos bajo estándares técnicos, mantenimiento de equipos de cómputo, atención a requerimientos y aplicación en etapa práctica.",

        habilidades_subtitulo: "STACK TÉCNICO",
        habilidades_titulo: "Habilidades",
        habilidad_backend_titulo: "Lenguajes y Backend",
        habilidad_backend_descripcion: "Programación orientada a objetos, lógica de negocio, estructuras de datos y servicios web.",
        habilidad_frontend_titulo: "Web y Frontend",
        habilidad_frontend_descripcion: "Construcción de interfaces limpias, diseño responsivo e interactividad en el navegador.",
        habilidad_cloud_titulo: "Cloud y Seguridad",
        habilidad_cloud_descripcion: "Arquitectura esencial en la nube, fundamentos de redes y defensa de sistemas.",

        certificaciones_titulo: "Certificaciones",
        certificacion_ver: "Ver credencial",

        servicios_subtitulo: "CAPACIDADES",
        servicios_titulo: "Servicios",
        servicio1_titulo: "Backend Development",
        servicio1_descripcion: "Desarrollo de lógica de negocio, estructuración de datos y servicios web organizados en Java. Busco construir código limpio, mantenible y bien fundamentado.",
        servicio2_titulo: "Cloud Essentials",
        servicio2_descripcion: "Comprensión y aplicación de arquitectura en la nube, buenas prácticas de seguridad, entornos Linux/contenedores e infraestructura escalable sobre AWS, apoyando despliegues confiables y automatizados.",
        servicio3_titulo: "Full-Stack Web",
        servicio3_descripcion: "Creación de sitios y aplicaciones web responsivas que conectan interfaces claras en el navegador con la lógica y los datos del sistema. Ideal para dar vida a productos web completos.",

        proyectos_subtitulo: "TRABAJOS",
        proyectos_titulo: "Proyectos",
        proyecto1_titulo: "Pasión Viajera — Agencia de Viajes",
        proyecto1_descripcion: "Sitio web de agencia de viajes con catálogo de destinos, sección institucional y flujo interactivo.",
        proyecto2_titulo: "Planificador de Tareas Personal",
        proyecto2_descripcion: "Aplicación web para organizar tareas diarias, prioridades y seguimiento de pendientes con una interfaz clara e interactiva.",
        proyecto3_titulo: "Concesionario de Autos",
        proyecto3_descripcion: "Sitio web para concesionario automotriz con catálogo de vehículos, ficha de modelos e interfaz interactiva.",
        proyecto_datos_titulo: "Factores de Riesgo Cardíaco — BRFSS 2022",
        proyecto_datos_descripcion: "Ciclo completo de ciencia de datos sobre ~445.000 registros del CDC: limpieza, EDA, pruebas de hipótesis (Chi-cuadrado, Mann-Whitney U) y modelos predictivos.",
        proyecto_iot_titulo: "Sistema IoT de Parqueadero Concurrente",
        proyecto_iot_descripcion: "Sistema distribuido cliente-servidor en WiFi con Raspberry Pi Pico 2W, sensores IR, servos SG90, GUI en Tkinter de 40 puestos, sincronización con Locks y persistencia en JSON.",
        proyecto_ver: "Ver proyecto",
        ver_mas: "Ver más",
        ver_menos: "Ver menos",

        contacto_subtitulo: "CANAL DIRECTO",
        contacto_titulo: "Contáctame",
        contacto_descripcion: "¿Tienes una oportunidad laboral, un proyecto tecnológico o simplemente quieres conectar? Estoy abierto a conversar.",
        contacto_email: "Email",
        contacto_ubicacion: "Ubicación",
        contacto_ciudad: "Bogotá, Colombia",

        pie_carrera: "Ingeniería de Sistemas",
        pie_frase: "“Las personas lo suficientemente locas como para pensar que pueden cambiar el mundo son las que lo hacen.”",
        pie_ubicacion: "Bogotá, Colombia"
    },

    en: {
        titulo_pagina: "Sebastián García | Portfolio",
        nav_sobre_mi: "About me",
        nav_habilidades: "Skills",
        nav_servicios: "Services",
        nav_proyectos: "Projects",
        nav_contacto: "Contact",
        boton_cv: "Download CV",

        inicio_etiqueta: "SYSTEMS ENGINEER",
        inicio_titulo: "Hi, I'm Sebastián García",
        inicio_subtitulo: "Systems Engineer | Full-Stack Developer | Cloud-Focused Builder",
        inicio_descripcion: "I build backend architecture, frontend interfaces, and cloud solutions designed to scale without friction, combining engineering best practices, automation, and solid foundations for data-driven systems",
        boton_proyectos: "View Projects",

        sobre_mi_subtitulo: "PROFILE",
        sobre_mi_titulo: "About Me",
        sobre_mi_p1: "I am a Systems Engineering student and developer focused on software solutions, passionate about technology and continuous learning. Currently, I combine backend development with my growth in Cloud Computing, strengthening my knowledge in cloud architecture, infrastructure, automation, and best practices to design scalable and reliable systems.",
        sobre_mi_p2: "In the long term, I plan to specialize in Machine Learning and Artificial Intelligence, combining cloud infrastructure with data-driven solutions to build intelligent systems that solve real-world problems.",
        sobre_mi_p3: "I am motivated by taking on new challenges, working in teams, and learning constantly. Currently, I am open to entry-level opportunities, internships, or my first role in Backend Development, as well as collaborative projects in Cloud Computing, DevOps, Machine Learning, and Artificial Intelligence.",

        educacion_titulo: "Academic Background & Education",
        edu1_titulo: "Systems Engineer",
        edu1_institucion: "Universidad EAN",
        edu1_estado: "5th Semester · In Progress",
        edu1_descripcion: "Software development, systems architecture, databases, and networking, complemented by Cloud Computing, Machine Learning foundations, Artificial Intelligence, and a focus on entrepreneurship and innovation.",
        edu2_titulo: "Full-Stack / Java Developer",
        edu2_institucion: "Generation Colombia",
        edu2_estado: "December 2026",
        edu2_descripcion: "Intensive Full-Stack development program focused on Java, object-oriented programming, backend logic, databases, and building modern web applications.",
        edu3_titulo: "Systems Technician",
        edu3_institucion: "Servicio Nacional de Aprendizaje (SENA)",
        edu3_estado: "November 2024",
        edu3_descripcion: "Technical training focused on networking and telecommunications, covering physical data network implementation under technical standards, computer hardware maintenance, request support, and applied internship experience.",

        habilidades_subtitulo: "TECH STACK",
        habilidades_titulo: "Skills",
        habilidad_backend_titulo: "Languages & Backend",
        habilidad_backend_descripcion: "Object-oriented programming, business logic, data structures, and web services.",
        habilidad_frontend_titulo: "Web & Frontend",
        habilidad_frontend_descripcion: "Building clean interfaces, responsive design, and browser interactivity.",
        habilidad_cloud_titulo: "Cloud & Security",
        habilidad_cloud_descripcion: "Core cloud architecture, networking fundamentals, and system defense.",

        certificaciones_titulo: "Certifications",
        certificacion_ver: "View credential",

        servicios_subtitulo: "CAPABILITIES",
        servicios_titulo: "Services",
        servicio1_titulo: "Backend Development",
        servicio1_descripcion: "Development of business logic, data structuring, and organized web services in Java. Focused on writing clean, maintainable, and well-structured code.",
        servicio2_titulo: "Cloud Essentials",
        servicio2_descripcion: "Understanding and applying cloud architecture, security best practices, Linux/container environments, and scalable infrastructure on AWS, supporting reliable and automated deployments.",
        servicio3_titulo: "Full-Stack Web",
        servicio3_descripcion: "Creation of responsive websites and web applications that connect clear browser interfaces with system logic and data. Ideal for bringing complete web products to life.",

        proyectos_subtitulo: "WORK",
        proyectos_titulo: "Projects",
        proyecto1_titulo: "Pasión Viajera — Travel Agency",
        proyecto1_descripcion: "Travel agency website featuring a destination catalog, institutional section, and interactive flow.",
        proyecto2_titulo: "Personal Task Planner",
        proyecto2_descripcion: "Web application to organize daily tasks, priorities, and pending items with a clean and interactive interface.",
        proyecto3_titulo: "Car Dealership",
        proyecto3_descripcion: "Automotive dealership website featuring a vehicle catalog, model details, and interactive interface.",
        proyecto_datos_titulo: "Heart Disease Risk Factors — BRFSS 2022",
        proyecto_datos_descripcion: "End-to-end data science workflow on ~445,000 CDC records: data cleaning, EDA, hypothesis testing (Chi-square, Mann-Whitney U), and predictive classification models.",
        proyecto_iot_titulo: "Concurrent IoT Parking System",
        proyecto_iot_descripcion: "Distributed client-server WiFi system with Raspberry Pi Pico 2W, IR sensors, SG90 servos, 40-spot Tkinter GUI, Lock synchronization, and JSON persistence.",
        proyecto_ver: "View project",
        ver_mas: "Show more",
        ver_menos: "Show less",

        contacto_subtitulo: "DIRECT CHANNEL",
        contacto_titulo: "Contact Me",
        contacto_descripcion: "Do you have a job opportunity, a tech project, or just want to connect? I'm open to chat.",
        contacto_email: "Email",
        contacto_ubicacion: "Location",
        contacto_ciudad: "Bogotá, Colombia",

        pie_carrera: "Systems Engineering",
        pie_frase: "“The people who are crazy enough to think they can change the world are the ones who do.”",
        pie_ubicacion: "Bogotá, Colombia"
    }
};


// Botón "Ver más" de proyectos: muestra u oculta las tarjetas con clase proyecto-extra
const seccionProyectos = document.getElementById("proyectos");
const botonVerMas = document.getElementById("botonVerMas");
let proyectosExpandidos = false;

function actualizarBotonVerMas() {
    const textos = TRADUCCIONES[idiomaActual];
    botonVerMas.textContent = proyectosExpandidos ? textos.ver_menos : textos.ver_mas;
    botonVerMas.setAttribute("aria-expanded", String(proyectosExpandidos));
}

botonVerMas.addEventListener("click", () => {
    proyectosExpandidos = !proyectosExpandidos;
    seccionProyectos.classList.toggle("proyectos-expandidos", proyectosExpandidos);
    actualizarBotonVerMas();
});


// Cambio de idioma. El idioma elegido se guarda en el navegador para la próxima visita
const botonIdioma = document.getElementById("botonIdioma");
let idiomaActual = localStorage.getItem("idiomaPortafolio") || "es";

function aplicarIdioma(idioma) {
    idiomaActual = TRADUCCIONES[idioma] ? idioma : "es";
    localStorage.setItem("idiomaPortafolio", idiomaActual);
    document.documentElement.lang = idiomaActual;

    const textos = TRADUCCIONES[idiomaActual];
    document.title = textos.titulo_pagina;

    document.querySelectorAll("[data-texto]").forEach((elemento) => {
        const clave = elemento.getAttribute("data-texto");
        if (textos[clave]) {
            elemento.textContent = textos[clave];
        }
    });

    // El botón muestra el idioma al que se puede cambiar
    botonIdioma.textContent = idiomaActual === "es" ? "EN" : "ES";
    botonIdioma.setAttribute(
        "aria-label",
        idiomaActual === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish"
    );

    actualizarBotonVerMas();
}

botonIdioma.addEventListener("click", () => {
    aplicarIdioma(idiomaActual === "es" ? "en" : "es");
});

aplicarIdioma(idiomaActual);