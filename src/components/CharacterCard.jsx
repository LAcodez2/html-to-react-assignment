export default function CharacterCard({ character }) {
  return (
    <div className="character-card">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>{character.title}</p>
      <p>Power Level: {character.powerLevel}</p>
    </div>
  );
}
