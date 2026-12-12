import Content from './components/Content';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import { useEffect, useReducer, useState } from 'react';
import { useWeather } from './hooks/useWeather';
import type { WeatherQuery, Units, SavedLocation } from './types';
import ErrorBoundary from './components/ErrorBoundary';
import ErrorTrigger from './components/ErrorTrigger';
import savedLocationsReducer from './state/savedLocationsReducer';
import useLocalStorage from './hooks/useLocalStorage';
import SavedLocations from './components/SavedLocations';
import './assets/app.css';

export function App() {
  const [query, setQuery] = useState<WeatherQuery | null>(null);
  const { data, status, error } = useWeather(query);
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'saved-locations',
    [],
  );

  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, storedLocations);

  useEffect(() => {
    setStoredLocations(savedLocations);
  }, [savedLocations, setStoredLocations]);
  const handleSearch = (city: string, units: Units) => {
    setQuery({ city, units });
  };
  const handleSave = () => {
    if (!data || !query) return;
    dispatch({
      type: 'ADD',
      payload: {
        id: crypto.randomUUID(),
        name: data.name,
        latitude: data.latitude,
        longitude: data.longitude,
        units: query.units,
        status: 'success',
        weather: {
          tempC: data?.tempC ?? 0,
          code: data?.code ?? 0,
          fetchedAt: Date.now(),
        },
      },
    });
  };

  const handleRemove = (location: SavedLocation) => {
    dispatch({
      type: 'REMOVE',
      payload: location,
    });
  };
  const handleRefetch = (location: SavedLocation) => {
    dispatch({
      type: 'REFETCH_START',
      payload: location,
    });
  };

  return (
    <ErrorBoundary>
      <main>
        <Header />
        <SearchBar onSearch={handleSearch} />
        <Content
          status={status}
          data={data}
          error={error}
          units={query?.units ?? 'metric'}
          onSave={handleSave}
        />
        <SavedLocations
          locations={savedLocations}
          onRemove={handleRemove}
          onRefetch={handleRefetch}
          dispatch={dispatch}
        />
        <ErrorTrigger />
      </main>
    </ErrorBoundary>
  );
}

export default App;
