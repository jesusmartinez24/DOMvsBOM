const ciudades = [
    "Tijuana",
    "Monterrey",
    "Guadalajara",
    "CDMX",
    "Merida"
];

ciudades.forEach(function(ciudad) {
    console.log(ciudad);
});

const boton = document.getElementById("btnMostrar");
const lista = document.getElementById("listaCiudades");

boton.addEventListener("click", function() {
    const ul = document.createElement("ul");

    ciudades.forEach(function(ciudad) {
        const li = document.createElement("li");
        li.textContent = ciudad;
        ul.appendChild(li);
    });

    lista.innerHTML = "";
    lista.appendChild(ul);
});
