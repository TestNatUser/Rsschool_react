import ContentItem from './ContentItem';

function Content() {
  const contentItems = [
    {
      image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
      name: 'Rick Sanchez',
      species: 'Human',
      status: 'Alive',
      episode: '1',
    },
    {
      image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
      name: 'Morty Smith',
      species: 'Human',
      status: 'Alive',
      episode: '2',
    },
    {
      image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
      name: 'Summer Smith',
      species: 'Human',
      status: 'Alive',
      episode: '3',
    },
  ];
  return (
    <div>
      {contentItems.map((item) => (
        <ContentItem key={item.id} {...item} />
      ))}
    </div>
  );
}

export default Content;
