import "./App.css";
import { characters } from "./data/fma-data";
import CharacterList from "./components/CharacterList";

function App() {
  return (
    <div className="App">
      <h1>Fullmetal Alchemist Characters</h1>
      <CharacterList characters={characters} />
    </div>
  );
}

export default App;
