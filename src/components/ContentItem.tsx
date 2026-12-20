import type { Character } from '../types';

function ContentItem({ character }: { character: Character }) {
  return (
    <div>
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>
        <strong>Species:</strong> {character.species}
      </p>
      <p>
        <strong>Status:</strong> {character.status}
      </p>
      <p>
        <strong>Location:</strong> {character.location.name}
      </p>
      <p>
        <strong>Origin:</strong> {character.origin.name}
      </p>
      <p>
        <strong>Gender:</strong> {character.gender}
      </p>
    </div>
  );
}

export default ContentItem;
