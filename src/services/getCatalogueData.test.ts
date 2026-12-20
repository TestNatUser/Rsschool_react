import { getCatalogueData, getCatalogueDataById } from './getCatalogueData';

describe('getCatalogueData', () => {
  it('should return the catalogue data', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          info: {
            count: 1,
            pages: 1,
            next: null,
            prev: null,
          },
        }),
        { status: 200 },
      ),
    );
    const data = await getCatalogueData(1);
    expect(data).toBeDefined();
    vi.restoreAllMocks();
  });
  it('should return the catalogue data by name', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          info: {
            count: 1,
            pages: 1,
            next: null,
            prev: null,
          },
        }),
        { status: 200 },
      ),
    );
    const data = await getCatalogueData(1, 'Rick');
    expect(data).toBeDefined();
  });

  it('should return the catalogue data by id', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          info: {
            count: 1,
            pages: 1,
            next: null,
            prev: null,
          },
        }),
        { status: 200 },
      ),
    );
    const data = await getCatalogueDataById('1');
    expect(data).toBeDefined();
    vi.restoreAllMocks();
  });

  it('should throw an error if the id is not provided', async () => {
    await expect(getCatalogueDataById('')).rejects.toThrow('ID is required');
  });
  it('should throw an error if the data is not found', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(getCatalogueDataById('1')).rejects.toThrow('Failed to fetch character');
    vi.restoreAllMocks();
  });
  it('should throw an error if the data is not found', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(getCatalogueData(1, 'Rick')).rejects.toThrow('Failed to fetch characters');
    vi.restoreAllMocks();
  });
});
