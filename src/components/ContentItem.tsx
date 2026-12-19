import type { Character } from '../types';

function ContentItem({ character }: { character: Character }) {
  return (
    <div>
      <img src={character.image} alt={character.name} />
      <h2>Character: {character.name}</h2>
      <p>Species: {character.species}</p>
      <p>Status: {character.status}</p>
      <p>Episode: {character.episode}</p>
      <p>Location: {character.location.name}</p>
      <p>Origin: {character.origin.name}</p>
      <p>Gender: {character.gender}</p>
      <p>Type: {character.type}</p>
      <p>Created: {character.created}</p>
      <p>URL: {character.url}</p>
      <p>Episode: {character.episode}</p>
    </div>
  );
}

export default ContentItem;
