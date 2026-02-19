import { BrowserRouter, Routes, Route } from "react-router-dom";
import PokemonSearchPage from "./Pages/PokemonSearchPage";
import TeamPage from "./Pages/TeamPage";
import { PokemonProvider } from "./Context/PokemonContext";
import './index.css'

function App() {
  return (
    <PokemonProvider >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PokemonSearchPage />} />
          <Route path="/search-pokemons" element={<PokemonSearchPage />} />
          <Route path="/mon-equipe" element={<TeamPage />} />
        </Routes>
      </BrowserRouter>
    </PokemonProvider>
  );
}
export default App;