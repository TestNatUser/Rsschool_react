import type { Character, CharacterResponse } from '../types';

async function getCatalogueData(): Promise<CharacterResponse> {
  const response = await fetch(`${import.meta.env.VITE_RICK_AND_MORTY_API_URL}/character`);
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  const data = await response.json();
  return data.results;
}

async function getCatalogueDataById(id: string): Promise<Character> {
  const response = await fetch(`${import.meta.env.VITE_RICK_AND_MORTY_API_URL}/character/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch character');
  }
  const data = await response.json();
  return data;
}

export { getCatalogueData, getCatalogueDataById };
