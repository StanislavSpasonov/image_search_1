import { useCallback, useEffect, useRef, useState } from 'react';

import { PIXABAY_PER_PAGE, PixabayApiError, searchImages } from '../api/pixabay';
import type { PixabayImage } from '../types/pixabay';

type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

export function usePixabaySearch() {
  const [query, setQuery] = useState('');
  const [images, setImages] = useState<PixabayImage[]>([]);
  const [totalHits, setTotalHits] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const abortControllerRef = useRef<AbortController | null>(null);

  const isLoading = status === 'loading';
  const isEmpty = status === 'success' && images.length === 0;

  const runSearch = useCallback(async (nextQuery: string) => {
    const normalizedQuery = nextQuery.trim();

    if (!normalizedQuery) {
      setErrorMessage('Введите запрос для поиска.');
      setStatus('error');
      setImages([]);
      setTotalHits(0);
      setHasMore(false);
      setQuery('');
      setPage(1);
      return null;
    }

    abortControllerRef.current?.abort();
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setQuery(normalizedQuery);
    setPage(1);
    setImages([]);
    setTotalHits(0);
    setHasMore(false);
    setErrorMessage('');
    setIsLoadingMore(false);
    setStatus('loading');

    try {
      const response = await searchImages(normalizedQuery, 1, {
        signal: abortController.signal,
      });

      setImages(response.hits);
      setTotalHits(response.totalHits);
      setHasMore(response.hits.length < Math.min(response.totalHits, 500));
      setStatus('success');

      return response;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return null;
      }

      const message =
        error instanceof PixabayApiError
          ? error.message
          : 'Не удалось выполнить поиск.';

      setErrorMessage(message);
      setStatus('error');
      setImages([]);
      setTotalHits(0);
      setHasMore(false);

      return null;
    }
  }, []);

  const loadMore = useCallback(async () => {
    if (!query || isLoading || isLoadingMore || !hasMore) {
      return;
    }

    const nextPage = page + 1;
    setIsLoadingMore(true);
    setErrorMessage('');

    try {
      const response = await searchImages(query, nextPage);
      const nextImagesLength = images.length + response.hits.length;

      setImages((currentImages) => [...currentImages, ...response.hits]);
      setTotalHits(response.totalHits);
      setHasMore(
        response.hits.length > 0 && nextImagesLength < Math.min(response.totalHits, 500),
      );
      setPage(nextPage);
      setStatus('success');
    } catch (error) {
      const message =
        error instanceof PixabayApiError
          ? error.message
          : 'Не удалось загрузить следующую страницу.';

      setErrorMessage(message);
      setStatus('error');
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasMore, images.length, isLoading, isLoadingMore, page, query]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  return {
    errorMessage,
    hasMore,
    images,
    isEmpty,
    isLoading,
    isLoadingMore,
    loadMore,
    pageSize: PIXABAY_PER_PAGE,
    query,
    runSearch,
    status,
    totalHits,
  };
}
