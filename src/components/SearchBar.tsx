import { useState } from 'react';
import type { Units, UnitsSelectorProps } from '../types/index';
import type { FormEvent } from 'react';

function SearchBar({ onSearch }: { onSearch: (city: string, units: Units) => void }) {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  const handleUnitsChange = (value: Units) => {
    setUnit(value);
  };
  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(city.trim(), unit);
  };
  return (
    <form onSubmit={handleSearch}>
      <label htmlFor="city">City</label>
      <input
        id="city"
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button id="search" type="submit">
        Search
      </button>
      <UnitsSelector unit={unit} handleUnitsChange={handleUnitsChange} />
    </form>
  );
}

function UnitsSelector({ unit, handleUnitsChange }: UnitsSelectorProps) {
  return (
    <div className="units-selector">
      <label aria-label="Metric" htmlFor="metric">
        Metric
      </label>
      <input
        id="metric"
        type="radio"
        name="units"
        className={`units ${unit === 'metric' ? 'active' : ''}`}
        onChange={() => handleUnitsChange('metric')}
        checked={unit === 'metric'}
      />
      <label aria-label="Imperial" htmlFor="imperial">
        Imperial
      </label>
      <input
        id="imperial"
        type="radio"
        name="units"
        className={`units ${unit === 'imperial' ? 'active' : ''}`}
        onChange={() => handleUnitsChange('imperial')}
        checked={unit === 'imperial'}
      />
    </div>
  );
}

export default SearchBar;
