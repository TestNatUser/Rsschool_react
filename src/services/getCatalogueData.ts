async function getCatalogueData() {
  const response = await fetch(`${import.meta.env.VITE_RICK_AND_MORTY_API_URL}/character`);
  const data = await response.json();
  return data.results;
}

export default getCatalogueData;
