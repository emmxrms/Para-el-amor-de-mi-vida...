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

const canciones = [
    {
        titulo: "Yoko",
        artista: "Álvaro Díaz",
        archivo: "musica/yoko.mp3",
        dedicatoria: "Una canción especial para ti. ♡"
    },
    {
        titulo: "Lo que siento",
        artista: "Cuco",
        archivo: "musica/lo-que-siento.mp3",
        dedicatoria: "Una canción especial para ti. ♡"
    },
    {
        titulo: "Beso",
        artista: "Jósean Log",
        archivo: "musica/beso.mp3",
        dedicatoria: "Una canción especial para ti. ♡"
    },
    {
        titulo: "INAROW62",
        artista: "Álvaro Díaz",
        archivo: "musica/inarow62.mp3",
        dedicatoria: "Una canción especial para ti. ♡"
    },
    {
        titulo: "Reina Pepiada",
        artista: "Álvaro Díaz",
        archivo: "musica/reina-pepiada.mp3",
        dedicatoria: "Una canción especial para ti. ♡"
    }
];

let cancionActual = 0;

const audio = document.getElementById("audioMusica");

function cargarCancion(indice) {
    cancionActual = indice;

    const cancion = canciones[cancionActual];

    document.getElementById("tituloCancion").textContent = cancion.titulo;
    document.getElementById("artistaCancion").textContent = cancion.artista;
    document.getElementById("dedicatoriaMusica").textContent = cancion.dedicatoria;

    audio.src = cancion.archivo;
    audio.load();
}

function reproducirMusica() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

function reiniciarCancion() {
    const reproductor = document.getElementById("audioMusica");

    reproductor.pause();
    reproductor.currentTime = 0;
    reproductor.play();
}

function cambiarCancion(direccion) {
    cancionActual =
        (cancionActual + direccion + canciones.length) % canciones.length;

    cargarCancion(cancionActual);
    audio.play();
}

const lista = document.getElementById("listaCanciones");

canciones.forEach((cancion, indice) => {
    const boton = document.createElement("button");

    boton.textContent = `${indice + 1}. ${cancion.titulo}`;

    boton.onclick = () => {
        cargarCancion(indice);
        audio.play();
    };

    lista.appendChild(boton);
});

cargarCancion(0);

function mostrarMusica() {
    const musica = document.getElementById("musica");

    musica.style.display = "block";

    musica.scrollIntoView({
        behavior: "smooth"
    });
}