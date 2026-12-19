import type { Character, CharacterResponse } from '../types';

async function getCatalogueData(
  page: number = 1,
  search?: string | null,
): Promise<CharacterResponse> {
  const response = await fetch(
    `${import.meta.env.VITE_RICK_AND_MORTY_API_URL}/character/?page=${page}${search ? `?search=${search}` : ''}`,
  );
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  const data: CharacterResponse = await response.json();
  return data;
}

async function getCatalogueDataById(id: string): Promise<Character> {
  if (!id) {
    throw new Error('ID is required');
  }
  const response = await fetch(`${import.meta.env.VITE_RICK_AND_MORTY_API_URL}/character/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch character');
  }
  const data: Character = await response.json();
  return data;
}

export { getCatalogueData, getCatalogueDataById };
