import { Link, useSearchParams } from 'react-router';
import type { ContentProps } from '../types';
import ContentItem from './ContentItem';

function Content({ data }: ContentProps) {
  const [searchParams] = useSearchParams();

  const currentPage = Number(searchParams.get('page') ?? '1');

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams);

    params.set('page', String(page));

    return `/?${params.toString()}`;
  };

  const createCharacterUrl = (id: number) => {
    const params = new URLSearchParams(searchParams);
    return `/character/${id}?${params.toString()}`;
  };

  return (
    <div>
      <div className="character-grid">
        {data.results.map((item) => (
          <Link to={createCharacterUrl(item.id)} key={item.id} className="character-link">
            <ContentItem character={item} />
          </Link>
        ))}
      </div>

      <div className="pagination">
        {data.info.prev && <Link to={createPageUrl(currentPage - 1)}>Previous</Link>}

        <span>
          Page {currentPage} of {data.info.pages}
        </span>

        {data.info.next && <Link to={createPageUrl(currentPage + 1)}>Next</Link>}
      </div>
    </div>
  );
}

export default Content;
