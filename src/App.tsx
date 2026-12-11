import Content from './components/Content';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import { useState } from 'react';
import { useWeather } from './hooks/useWeather';
import type { WeatherQuery, Units } from './types';

export function App() {
  const [query, setQuery] = useState<WeatherQuery | null>(null);

  const { data, status, error } = useWeather(query);

  const handleSearch = (city: string, units: Units) => {
    setQuery({ city, units });
  };

  return (
    <main>
      <Header />
      <SearchBar onSearch={handleSearch} />
      <Content
        status={status}
        data={data}
        error={error}
        city={query?.city ?? ''}
        units={query?.units ?? 'metric'}
      />
    </main>
  );
}

export default App;
