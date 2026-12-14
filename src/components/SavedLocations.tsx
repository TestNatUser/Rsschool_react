import SavedLocationItem from './SavedLocationItem';
import type { SavedLocationsProps } from '../types';

function SavedLocations({ locations, onRemove, onRefetch, dispatch }: SavedLocationsProps) {
  if (locations.length === 0) {
    return <div className="saved-locations">No saved locations</div>;
  }
  return (
    <div className="saved-locations">
      {locations.map((location) => (
        <SavedLocationItem
          key={location.id}
          location={location}
          onRemove={() => onRemove(location)}
          onRefetch={() => onRefetch(location)}
          dispatch={dispatch}
        />
      ))}
    </div>
  );
}

export default SavedLocations;
