const grid = document.getElementById("pokemon-grid");
const status = document.getElementById("status");

async function fetchPokemon(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  return res.json();
}

function createCard(pokemon) {
  const card = document.createElement("div");
  card.className = "card";

  const idEl = document.createElement("span");
  idEl.className = "card-id";
  idEl.textContent = `#${String(pokemon.id).padStart(3, "0")}`;

  const img = document.createElement("img");
  img.src = pokemon.sprites.front_default;
  img.alt = pokemon.name;

  const name = document.createElement("div");
  name.className = "card-name";
  name.textContent = pokemon.name;

  const typesEl = document.createElement("div");
  typesEl.className = "card-types";

  pokemon.types.forEach((t) => {
    const badge = document.createElement("span");
    badge.className = `type-badge type-${t.type.name}`;
    badge.textContent = t.type.name;
    typesEl.appendChild(badge);
  });

  card.append(idEl, img, name, typesEl);
  return card;
}

async function loadAll() {
  try {
    const promises = [];
    for (let i = 1; i <= 30; i++) promises.push(fetchPokemon(i));
    const results = await Promise.all(promises);

    status.remove();
    results.forEach((p) => grid.appendChild(createCard(p)));
  } catch (err) {
    status.innerHTML =
      "⚠️ Gagal mengambil data. Periksa koneksi internet kamu.";
  }
}

loadAll();
