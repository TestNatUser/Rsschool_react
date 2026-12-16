import type { ContentItemProps } from '../types';

function ContentItem({ image, name, species, status, episode }: ContentItemProps) {
  return (
    <div>
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{species}</p>
      <p>{status}</p>
      <p>{episode}</p>
    </div>
  );
}

export default ContentItem;
