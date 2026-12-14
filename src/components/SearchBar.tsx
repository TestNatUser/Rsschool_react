import { useState, type FormEvent } from 'react';
import type { Units, UnitsSelectorProps } from '../types/index';

function SearchBar({ onSearch }: { onSearch: (city: string, units: Units) => void }) {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  const handleUnitChange = (value: Units) => {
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
      <UnitsSelector unit={unit} onUnitChange={handleUnitChange} />
    </form>
  );
}

function UnitsSelector({ unit, onUnitChange }: UnitsSelectorProps) {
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
        onChange={() => onUnitChange('metric')}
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
        onChange={() => onUnitChange('imperial')}
        checked={unit === 'imperial'}
      />
    </div>
  );
}

export default SearchBar;
