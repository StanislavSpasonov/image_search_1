import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PIXABAY_PER_PAGE, PixabayApiError, searchImages } from './pixabay';
import type { PixabaySearchResponse } from '../types/pixabay';

const mockResponse: PixabaySearchResponse = {
  total: 1,
  totalHits: 1,
  hits: [
    {
      id: 1,
      pageURL: 'https://pixabay.com/photos/example-1/',
      type: 'photo',
      tags: 'berlin, city',
      previewURL: 'https://example.com/preview.jpg',
      webformatURL: 'https://example.com/web.jpg',
      largeImageURL: 'https://example.com/large.jpg',
      user: 'Pixabay User',
      userImageURL: '',
      likes: 10,
      views: 100,
      downloads: 5,
    },
  ],
};

describe('searchImages', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_PIXABAY_API_KEY', 'test-key');
  });

  afterEach(() => {
    window.__APP_CONFIG__ = undefined;
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('requests Pixabay with the MVP search parameters', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResponse), {
        headers: { 'Content-Type': 'application/json' },
        status: 200,
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const result = await searchImages('Берлин', 2);
    const requestUrl = new URL(fetchMock.mock.calls[0][0] as string);

    expect(result).toEqual(mockResponse);
    expect(requestUrl.origin).toBe('https://pixabay.com');
    expect(requestUrl.searchParams.get('key')).toBe('test-key');
    expect(requestUrl.searchParams.get('q')).toBe('Берлин');
    expect(requestUrl.searchParams.get('lang')).toBe('ru');
    expect(requestUrl.searchParams.get('image_type')).toBe('photo');
    expect(requestUrl.searchParams.get('orientation')).toBe('all');
    expect(requestUrl.searchParams.get('safesearch')).toBe('true');
    expect(requestUrl.searchParams.get('page')).toBe('2');
    expect(requestUrl.searchParams.get('per_page')).toBe(String(PIXABAY_PER_PAGE));
  });

  it('prefers runtime Docker config over build-time env', async () => {
    window.__APP_CONFIG__ = {
      VITE_PIXABAY_API_KEY: 'runtime-key',
    };
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResponse), {
        headers: { 'Content-Type': 'application/json' },
        status: 200,
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await searchImages('Берлин', 1);
    const requestUrl = new URL(fetchMock.mock.calls[0][0] as string);

    expect(requestUrl.searchParams.get('key')).toBe('runtime-key');
  });

  it('throws a readable error when the API key is missing', async () => {
    vi.stubEnv('VITE_PIXABAY_API_KEY', '');

    await expect(searchImages('Берлин', 1)).rejects.toThrow(PixabayApiError);
    await expect(searchImages('Берлин', 1)).rejects.toThrow(
      'Не задан VITE_PIXABAY_API_KEY.',
    );
  });

  it('throws a readable error for an empty query', async () => {
    await expect(searchImages('   ', 1)).rejects.toThrow('Введите запрос');
  });

  it('throws a readable error for failed HTTP responses', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('Forbidden', { status: 403 })),
    );

    await expect(searchImages('Берлин', 1)).rejects.toThrow(
      'Pixabay вернул ошибку 403.',
    );
  });
});
