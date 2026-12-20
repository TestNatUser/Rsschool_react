import ContentItem from '../components/ContentItem';
import type { Character } from '../types';
import { Link, useLoaderData, useSearchParams } from 'react-router';

function CharacterPage() {
  const character = useLoaderData<Character>();
  const [searchParams] = useSearchParams();
  return (
    <aside className="character-detail">
      <ContentItem character={character} key={character.id} />
      <Link to={`/?${searchParams.toString()}`} className="error-page-link">
        Close
      </Link>
    </aside>
  );
}

export default CharacterPage;
