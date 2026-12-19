import ContentItem from '../components/ContentItem';
import type { Character } from '../types';
import { useLoaderData } from 'react-router';

function CharacterPage() {
  const character = useLoaderData<Character>();
  return <ContentItem character={character} key={character.id} />;
}

export default CharacterPage;
