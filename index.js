const modal = document.getElementById("ofertasModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

const slider = document.getElementById("slider");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let index = 0;

openModal.addEventListener("click", () => modal.classList.remove("hidden"));
closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

nextBtn.addEventListener("click", () => {
    if (index < 2) index++;
    else index = 0;
    slider.style.transform = `translateX(-${index * 100}%)`;
});

prevBtn.addEventListener("click", () => {
    if (index > 0) index--;
    else index = 2;
    slider.style.transform = `translateX(-${index * 100}%)`;
});

//Formulario Whatsapp
const form = document.getElementById("whatsappForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const promo = document.getElementById("promocion").value;
    const mensaje = document.getElementById("mensaje").value;

    // Número de WhatsApp
    const telefono = "5491137659081";

    const texto = `Hola! Soy ${nombre}, quisiera comprar la promo de (${promo}).%0A%0A${mensaje}`;
    const url = `https://wa.me/${telefono}?text=${texto}`;

    window.open(url, "_blank");
});

//Zoom IMG
const modalDos = document.getElementById("modalDos");
const modalImg = document.getElementById("modal-img");
const closeModalDos = document.getElementById("closeModalDos");

// Seleccionar todas las imágenes de la galería
document.querySelectorAll(".grid img").forEach(img => {
    img.addEventListener("click", () => {
        modalDos.classList.remove("hidden");
        modalImg.src = img.src; // usa el src de la imagen clickeada
    });
});

// Cerrar modal
closeModalDos.addEventListener("click", () => {
    modalDos.classList.add("hidden");
});

// Cerrar si se hace click fuera de la imagen
modalDos.addEventListener("click", (e) => {
    if (e.target === modalDos) {
        modalDos.classList.add("hidden");
    }
});

//Ver ofertas

const modalOfertas = document.getElementById("modal-ofertas");
const cerrarModalOfertas = document.getElementById("cerrarModalOfertas");

cerrarModalOfertas.addEventListener("click", () => {
    modalOfertas.classList.add("hidden");
})

window.onload = function () {
    const modal = document.getElementById("modal-ofertas");
    const listaOfertas = document.getElementById("lista-ofertas");
    const contenedor = document.getElementById("contenedor-ofertas");
    const titulo = document.getElementById("titulo-ofertas");

    // Array de ofertas por día (0 = Domingo, 1 = Lunes, ... 6 = Sábado)
    const ofertasPorDia = {
        1: ["👖 Lunes: 20% OFF en Pantalones", "👕 Descuento en Remeras y Buzos con Visa"],
        2: ["🧥 Martes: 2x1 en Camperas", " Mercado pago 15% de Descuento"],
        3: ["👗 Miércoles: 25% OFF Vestidos elegantes", "Santander Río 10% sin interes"],
        4: ["👔 Jueves: Camisas caballeros al 30% efectivo", "Tarjetas Visa 15% descuento sin interes"],
        5: ["👙 Viernes: Mayas y Biquinis descuentos 2x1", "Caballeros 20% ropa verano promo exclusiva"],
        6: ["🩴 Sábado: Accesorios de playa 10% Efectivo", "🕶️ Accesorios Descuento con Debito Visa 5% sin recargo"]
        // Domingo (0) lo dejamos sin ofertas
    };

    // Obtener el día actual
    const diaHoy = new Date().getDay();

    //  Llenar el MODAL
    if (listaOfertas) {
        if (ofertasPorDia[diaHoy]) {
            ofertasPorDia[diaHoy].forEach(oferta => {
                const li = document.createElement("li");
                li.textContent = oferta;
                listaOfertas.appendChild(li);
            });
        } else {
            const li = document.createElement("li");
            li.textContent = "🚫 Hoy no tenemos ofertas especiales, vuelve mañana 😉";
            listaOfertas.appendChild(li);
        }

        // Mostrar modal automáticamente
        modal.classList.remove("hidden");
    }

    // Llenar la SECCIÓN DE OFERTAS
    if (contenedor && titulo) {
        contenedor.innerHTML = ""; // limpiar por si acaso

        if (ofertasPorDia[diaHoy]) {
            const diasSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
            titulo.textContent = `Ofertas del ${diasSemana[diaHoy]}`;

            ofertasPorDia[diaHoy].forEach((oferta, i) => {
                const card = document.createElement("div");
                card.className = "relative bg-cover rounded-xl shadow-lg p-6 text-center text-white";

                // Fondo dinámico distinto por cada oferta
                const imagenes = [
                    "https://source.unsplash.com/400x300/?beach",
                    "https://source.unsplash.com/400x300/?travel",
                    "https://source.unsplash.com/400x300/?city",
                    "https://source.unsplash.com/400x300/?mountains",
                    "https://source.unsplash.com/400x300/?hotel",
                    "https://source.unsplash.com/400x300/?airplane"
                ];
                card.style.backgroundImage = `url('${imagenes[i % imagenes.length]}')`;

                // Overlay negro
                const overlay = document.createElement("div");
                overlay.className = "absolute inset-0 bg-blue-50 rounded-xl my-1";
                card.appendChild(overlay);

                // Texto oferta
                const content = document.createElement("div");
                content.className = "relative z-10 text-black";
                const p = document.createElement("p");
                p.textContent = oferta;
                content.appendChild(p);

                card.appendChild(content);
                contenedor.appendChild(card);
            });
        } else {
            titulo.textContent = "🚫 Hoy no tenemos ofertas especiales";
            const msg = document.createElement("p");
            msg.className = "text-center text-gray-600 col-span-3";
            msg.textContent = "Vuelve mañana para ver nuestras promociones 😉";
            contenedor.appendChild(msg);
        }
    }
};

//menu 
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});