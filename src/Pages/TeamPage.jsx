import { usePokemon } from "../Context/PokemonContext";

function TeamPage() {
  const { team } = usePokemon();

  return (
    <div>
      <h1>Mon équipe</h1>

      {team.length === 0 && <p>Aucun pokemon</p>}

      {team.map((pokemon, index) => (
        <div key={index}>
          <h3>{pokemon.name}</h3>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        </div>
      ))}
    </div>
  );
}
export default TeamPage;