import "../css/styles.css";



const views = document.querySelectorAll(".view");

const navigationButtons =
    document.querySelectorAll(".nav-button");

const currentPage =
    document.getElementById("current-page");

const toast =
    document.getElementById("toast");



const pageNames = {

    explorar: "Explorar",

    registro: "Registrar hallazgo",

    centros: "Centros de rehabilitación",

    ranking: "Clasificación",

    impacto: "Impacto ambiental"

};


function showView(viewName) {


    views.forEach(view => {

        view.classList.remove("active");

    });



    const selectedView =
        document.getElementById(viewName);

    if (!selectedView) return;

    selectedView.classList.add("active");



    navigationButtons.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.view === viewName) {

            button.classList.add("active");

        }

    });



    currentPage.textContent =
        pageNames[viewName] || "Explorar";


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}



navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        showView(button.dataset.view);

    });

});



document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", () => {

        showView(button.dataset.go);

    });

});



let notificationTimer;


function notify(message) {

    toast.textContent = message;

    toast.classList.add("show");


    clearTimeout(notificationTimer);


    notificationTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}



const nests = {

    1: {

        title: "Acumulación de residuos",

        description:
            "Se detectó una concentración de residuos cerca de un área pública. Se recomienda documentar el sitio y organizar su limpieza.",

        risk: "ALTO"

    },

    2: {

        title: "Residuos plásticos",

        description:
            "Se observan residuos plásticos dispersos. Una intervención temprana puede evitar que lleguen a drenajes y cuerpos de agua.",

        risk: "MEDIO"

    },

    3: {

        title: "Basura en vía pública",

        description:
            "Hay residuos acumulados en una zona de tránsito. Registra el hallazgo para facilitar su atención comunitaria.",

        risk: "ALTO"

    },

    4: {

        title: "Desechos orgánicos",

        description:
            "Se identificaron residuos orgánicos que requieren manejo adecuado para evitar malos olores y fauna nociva.",

        risk: "MEDIO"

    }

};



const nestModal =
    document.getElementById("nest-modal");

const modalTitle =
    document.getElementById("modal-title");

const modalDescription =
    document.getElementById("modal-description");

const modalRisk =
    document.getElementById("modal-risk");



function openNest(nestID) {

    const nest = nests[nestID];

    if (!nest) return;


    modalTitle.textContent = nest.title;

    modalDescription.textContent =
        nest.description;

    modalRisk.textContent = nest.risk;


    nestModal.classList.add("show");

}



document.querySelectorAll("[data-nest]").forEach(element => {

    element.addEventListener("click", () => {

        const nestID = element.dataset.nest;

        openNest(nestID);

    });

});



document.getElementById("close-modal")
    .addEventListener("click", () => {

        nestModal.classList.remove("show");

    });



nestModal.addEventListener("click", event => {

    if (event.target === nestModal) {

        nestModal.classList.remove("show");

    }

});



document.getElementById("modal-report")
    .addEventListener("click", () => {

        nestModal.classList.remove("show");

        showView("registro");

    });



function previewPhoto(inputID, previewID) {

    const input =
        document.getElementById(inputID);

    const preview =
        document.getElementById(previewID);


    input.addEventListener("change", () => {

        const file = input.files[0];


        if (!file) return;



        if (!file.type.startsWith("image/")) {

            notify("Selecciona un archivo de imagen.");

            input.value = "";

            return;

        }



        const imageURL =
            URL.createObjectURL(file);



        preview.innerHTML = "";

        const image =
            document.createElement("img");

        image.src = imageURL;

        image.alt = "Vista previa de fotografía";


        preview.appendChild(image);

    });

}



previewPhoto(
    "photo-before",
    "before-preview"
);




previewPhoto(
    "photo-after",
    "after-preview"
);




let playerPoints = 1250;



function updatePoints(amount) {

    playerPoints += amount;



    document.getElementById("player-points")
        .textContent =
        playerPoints.toLocaleString("es-MX");



    document.getElementById("rank-points")
        .textContent =
        `${playerPoints.toLocaleString("es-MX")} pts`;

}




const reportForm =
    document.getElementById("report-form");


reportForm.addEventListener("submit", event => {

    event.preventDefault();


    const reportName =
        document.getElementById("report-name").value.trim();


    const reportType =
        document.getElementById("report-type").value;


    const reportLevel =
        document.getElementById("report-level").value;


    const reportDescription =
        document.getElementById("report-description").value;



    if (!reportName) {

        notify("Ingresa un nombre para el hallazgo.");

        return;

    }



    console.log("Nuevo hallazgo:");

    console.log({

        nombre: reportName,

        tipo: reportType,

        nivel: reportLevel,

        descripcion: reportDescription

    });



    updatePoints(150);



    reportForm.reset();



    document.getElementById("before-preview")
        .textContent = "Selecciona una fotografía";


    document.getElementById("after-preview")
        .textContent = "Fotografía posterior a la limpieza";


    // Notificar al usuario

    notify(
        "¡Hallazgo registrado en esta demostración! +150 Eco-puntos"
    );


    // Volver al mapa

    showView("explorar");

});



document.querySelectorAll(".secondary-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            notify(
                "La información de este centro es ilustrativa."
            );

        });

    });




console.log("--------------------------------");

console.log("EcoDex iniciado correctamente.");

console.log("Versión: 0.1.0");

console.log("Modo: Prototipo frontend");

console.log("Base de datos: No conectada");

console.log("--------------------------------");
