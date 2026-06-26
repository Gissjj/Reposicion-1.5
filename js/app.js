let tarjeta = document.createElement("div");
tarjeta.classList.add("tarjeta");
let contenedor = document.getElementById("contenedor");

fetch("https://rickandmortyapi.com/api/character")
    .then(respuesta => respuesta.json())
    .then(datos => {
        datos.results.forEach(personaje => {

            const tarjeta = document.createElement("div");

            const info = document.createElement("div");

            info.classList.add("info");

            tarjeta.classList.add("tarjeta");

            tarjeta.innerHTML = `
        <img src="${personaje.image}">
    `;

            info.innerHTML = `
        <h2>${personaje.name}</h2>
        <p>Status: ${personaje.status}</p>
        <p>Species:: ${personaje.species}</p>
        <p>Gender: ${personaje.gender}</p>
        <p>Origin: ${personaje.origin.name}</p>
    `;
            
            tarjeta.appendChild(info);

            contenedor.appendChild(tarjeta);

        });
    });