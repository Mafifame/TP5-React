import { useState } from "react";
import { fetchPokemonByName } from "../Services/PokemonApi";
import { usePokemon } from "../Context/PokemonContext";

export default function PokemonSearchPage() {
  const [name, setName] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [errorSearch, setErrorSearch] = useState("");

  const { addPokemon, error } = usePokemon();

  const handleSearch = async () => {
    try {
      const data = await fetchPokemonByName(name);
      setPokemon(data);
      setErrorSearch("");
    } catch (err) {
    console.error(err)
      setPokemon(null);
      setErrorSearch("Pokemon non trouvé");
    }
  };

  return (
    <div>
      <h1>Rechercher un Pokémon</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nom du pokemon"
      />

      <button onClick={handleSearch}>Rechercher</button>

      {errorSearch && <p>{errorSearch}</p>}

      {pokemon && (
        <div>
          <h2>{pokemon.name}</h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p>HP : {pokemon.stats[0].base_stat}</p>

          <button onClick={() => addPokemon(pokemon)}>
            Ajouter à l'équipe
          </button>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
