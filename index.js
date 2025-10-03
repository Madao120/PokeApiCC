const statsList = document.getElementById("stats");
const sprite1 = document.getElementById("sprite1");
const sprite2 = document.getElementById("sprite2");
const ruido1 = document.getElementById("ruido1");
const generacion = document.getElementById("generacion");

const input = document.getElementById("pokemonInput");
const btn = document.getElementById("buscarBtn");

const limpiar = () => {
  statsList.innerHTML = "";
};
btn.addEventListener("click", () => {
  const pokemon = input.value.trim().toLowerCase();
  fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
    .then((response) => response.json())
    .then((data) => {


      //Estadísticas
      statsList.innerHTML = "";
      const stats = data.stats;
      stats.forEach((stat) => {
        const statLi = document.createElement("li");
        statLi.textContent = `${stat.stat.name}: ${stat.base_stat}`;
        statsList.appendChild(statLi);
      });

      // Sprites
      const imagen = data.sprites.front_default;
      const imagen2 = data.sprites.back_default;
      sprite1.src = imagen;
      sprite2.src = imagen2;

      //Ruido
      const sonido1 = data.cries.latest;
      ruido1.src = sonido1;

      // Habilidades
      const abilitiesContainer = document.getElementById("habilidades");
      abilitiesContainer.innerHTML = "";

      data.abilities.forEach((ab) => {
        const li = document.createElement("li");
        li.textContent = ab.ability.name;
        abilitiesContainer.appendChild(li);
      });

      //Generacion
      function calcGen(numero) {
        console.log(numero);
        if (numero <= 151) {
          return "1ª Generación-Kanto";
        } else if (numero <= 251) {
          return "2ª Generación-Jhoto";
        } else if (numero <= 386) {
          return "3ª Generación-Hoenn";
        } else if (numero <= 493) {
          return "4ª Generación-Sinnoh";
        } else if (numero <= 649) {
          return "5ª Generación-Unnova";
        } else if (numero <= 721) {
          return "6ª Generación-Kalos";
        } else if (numero <= 807) {
          return "7ª Generación-Alola";
        } else if (numero <= 898) {
          return "8ª Generación-Galar";
        } else if (numero <= 1025) {
          return "9ª Generación-Paldea";
        } else {
          return "no se ha encontrado la generación";
        }
      }
      generacion.textContent = calcGen(data.id);

      //Backgroud ----------------

      const header = document.querySelector("header");
      const footer = document.querySelector("footer");

      // quitar todas las clases previas y poner backDefault
      header.className = "backDefault";
      footer.className = "backDefault";

      // obtener primer tipo
      const tipoPrincipal = data.types[0].type.name;

      // mapear a tus clases CSS (porque en la API viene en inglés)
      const mapTipos = {
        water: "agua",
        fire: "fuego",
        grass: "planta",
        normal: "normal",
        steel: "acero",
        poison: "veneno",
        psychic: "psiquico",
        fairy: "hada",
        electric: "electrico",
        ground: "tierra",
        rock: "roca",
        bug: "bicho",
        dragon: "dragon",
        ghost: "fantasma",
        ice: "hielo",
        fighting: "lucha",
        dark: "siniestro",
      };

      if (mapTipos[tipoPrincipal]) {
        header.classList.add(mapTipos[tipoPrincipal]);
        footer.classList.add(mapTipos[tipoPrincipal]);
      }


      // Descripción del Pokémon desde la poke api adicional
      fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemon}`)
        .then((resp) => resp.json())
        .then((speciesData) => {
          // Filtrar todas las entradas en español
          const entradasEs = speciesData.flavor_text_entries.filter(
            (e) => e.language.name === "es"
          );

          const descContainer = document.getElementById("descripciones");

          // Limpiamos por si ya había algo
          descContainer.innerHTML = "";

          //Pasar el título a Mayçusculas
          function capitalizar(str) {
            return str.charAt(0).toUpperCase() + str.slice(1);
          }

          //Bucle para sacar las descripciones del
          entradasEs.forEach((entrada, i) => {
            const p = document.createElement("p");
            const version = capitalizar(entrada.version.name);
            p.textContent = `${version}: ${entrada.flavor_text}`;
            descContainer.appendChild(p);
          });
        });
    })
    .catch((error) => console.error("Error al obtener los datos:", error));
  console.error("Error al obtener los datos:", error);
  document.getElementById("descripciones").innerHTML =
    "<p style='color:red;'>Pokémon no encontrado. Intenta con otro nombre.</p>";
  sprite1.src = "";
  sprite2.src = "";
  ruido1.src = "";
  generacion.textContent = "";
});
