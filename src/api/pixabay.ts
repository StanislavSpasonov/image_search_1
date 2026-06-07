import type { PixabaySearchResponse } from '../types/pixabay';

const PIXABAY_API_URL = 'https://pixabay.com/api/';

export const PIXABAY_PER_PAGE = 30;

export class PixabayApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = 'PixabayApiError';
  }
}

interface SearchImagesOptions {
  signal?: AbortSignal;
}

function getApiKey() {
  const runtimeApiKey =
    typeof window !== 'undefined'
      ? window.__APP_CONFIG__?.VITE_PIXABAY_API_KEY
      : undefined;

  return runtimeApiKey?.trim() || import.meta.env.VITE_PIXABAY_API_KEY?.trim();
}

function assertPixabayResponse(data: unknown): asserts data is PixabaySearchResponse {
  if (
    typeof data !== 'object' ||
    data === null ||
    !('total' in data) ||
    !('totalHits' in data) ||
    !('hits' in data) ||
    typeof data.total !== 'number' ||
    typeof data.totalHits !== 'number' ||
    !Array.isArray(data.hits)
  ) {
    throw new PixabayApiError('Pixabay вернул данные в неожиданном формате.');
  }
}

export async function searchImages(
  query: string,
  page: number,
  options: SearchImagesOptions = {},
): Promise<PixabaySearchResponse> {
  const apiKey = getApiKey();
  const normalizedQuery = query.trim();

  if (!apiKey) {
    throw new PixabayApiError('Не задан VITE_PIXABAY_API_KEY.');
  }

  if (!normalizedQuery) {
    throw new PixabayApiError('Введите запрос для поиска.');
  }

  if (!Number.isInteger(page) || page < 1) {
    throw new PixabayApiError('Номер страницы должен быть положительным числом.');
  }

  const searchParams = new URLSearchParams({
    key: apiKey,
    q: normalizedQuery,
    lang: 'ru',
    image_type: 'photo',
    orientation: 'all',
    safesearch: 'true',
    page: String(page),
    per_page: String(PIXABAY_PER_PAGE),
  });

  let response: Response;

  try {
    response = await fetch(`${PIXABAY_API_URL}?${searchParams.toString()}`, {
      signal: options.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }

    throw new PixabayApiError('Не удалось подключиться к Pixabay.');
  }

  if (!response.ok) {
    throw new PixabayApiError(
      `Pixabay вернул ошибку ${response.status}.`,
      response.status,
    );
  }

  const data: unknown = await response.json();
  assertPixabayResponse(data);

  return data;
}
