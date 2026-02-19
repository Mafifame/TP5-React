import { createContext, useContext, useState } from "react";

const PokemonContext = createContext();

export function PokemonProvider({ children }) {
  const [team, setTeam] = useState([]);
  const [error, setError] = useState("");

  const addPokemon = (pokemon) => {
    if (team.length >= 6) {
      setError("Votre équipe contient déjà 6 pokémons !");
      return;
    }

    setTeam([...team, pokemon]);
    setError("");
  };

  return (
    <PokemonContext.Provider value={{ team, addPokemon, error }}>
      {children}
    </PokemonContext.Provider>
  );
}

export const usePokemon = () => useContext(PokemonContext);
