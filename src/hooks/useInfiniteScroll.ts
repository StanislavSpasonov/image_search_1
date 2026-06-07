import { useEffect, type RefObject } from 'react';

interface UseInfiniteScrollOptions {
  enabled: boolean;
  onLoadMore: () => void;
  rootMargin?: string;
}

export function useInfiniteScroll(
  targetRef: RefObject<Element | null>,
  { enabled, onLoadMore, rootMargin = '360px' }: UseInfiniteScrollOptions,
) {
  useEffect(() => {
    const target = targetRef.current;

    if (!target || !enabled) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [enabled, onLoadMore, rootMargin, targetRef]);
}
