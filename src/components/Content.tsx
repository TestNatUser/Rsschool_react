import { useState, useEffect } from 'react';
import { getCatalogueData } from '../services/getCatalogueData';
import type { Character } from '../types';
import ContentItem from './ContentItem';

function Content() {
  const [contentItems, setContentItems] = useState<Character[]>([]);

  useEffect(() => {
    getCatalogueData(1).then((data) => setContentItems(data.results));
  }, []);

  return (
    <div>
      {contentItems.map((item) => (
        <ContentItem character={item} key={item.id} />
      ))}
    </div>
  );
}

export default Content;
