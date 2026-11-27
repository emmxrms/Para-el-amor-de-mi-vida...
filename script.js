const boton = document.getElementById("botonSorpresa");
const abrirCarta = document.getElementById("abrirCarta");

const bienvenida = document.querySelector(".bienvenida");
const cartaPantalla = document.getElementById("cartaPantalla");
const contenidoCarta = document.getElementById("contenidoCarta");
const recuerdos = document.getElementById("recuerdos");

boton.addEventListener("click", function() {
    bienvenida.style.display = "none";
    cartaPantalla.style.display = "flex";
});

abrirCarta.addEventListener("click", function() {
    document.getElementById("sobre").style.display = "none";
    abrirCarta.style.display = "none";

    contenidoCarta.style.display = "block";

    const continuar = document.createElement("button");

    continuar.textContent = "Ver nuestros recuerdos ♡";

    continuar.style.marginTop = "25px";

    continuar.addEventListener("click", function() {
        cartaPantalla.style.display = "none";
        recuerdos.style.display = "block";
    });

    cartaPantalla.appendChild(continuar);
});

const datosrecuerdos = [
    {
        titulo: "Una persona especial ♡",
        descripcion: "Una persona que siempre llevaré conmigo."
    },
    {
        titulo: "Contigo todo es bonito ♡",
        descripcion: "Gracias por hacer tan especiales nuestros momentos."
    },
    {
        titulo: "Un recuerdo inolvidable ♡",
        descripcion: "Momentos que siempre recordaré."
    },
    {
        titulo: "Mi persona favorita ♡",
        descripcion: "lo que sea sea, siempre que esté contigo."
    }
];

function abrirFoto(indice) {

    const imagen = document.querySelectorAll(".foto img")[indice];

    document.getElementById("imagenGrande").src = imagen.src;

    document.getElementById("tituloFoto").textContent =
        datosrecuerdos[indice].titulo;

    document.getElementById("descripcionFoto").textContent =
        datosrecuerdos[indice].descripcion;

    document.getElementById("visor").style.display = "flex";
}

function cerrarFoto() {
    document.getElementById("visor").style.display = "none";
}