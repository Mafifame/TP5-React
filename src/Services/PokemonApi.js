const BASE_URL = "https://pokeapi.co/api/v2";

export async function fetchPokemonByName(name) {
    const cleanName = name.trim().toLowerCase();
    const reponse = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`);

    if (!reponse.ok) {
        throw new Error("Pokemon introuvable");
    }
    return reponse.json();
}
