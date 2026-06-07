import { useRef } from 'react';
import toast from 'react-hot-toast';

import { ImageGrid } from './components/ImageGrid';
import { Loader } from './components/Loader';
import { MessageState } from './components/MessageState';
import { SearchForm } from './components/SearchForm';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import { usePixabaySearch } from './hooks/usePixabaySearch';

function App() {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const {
    errorMessage,
    hasMore,
    images,
    isEmpty,
    isLoading,
    isLoadingMore,
    loadMore,
    query,
    runSearch,
    status,
    totalHits,
  } = usePixabaySearch();

  useInfiniteScroll(sentinelRef, {
    enabled: status === 'success' && hasMore && !isLoadingMore,
    onLoadMore: loadMore,
  });

  const handleSearch = async (nextQuery: string) => {
    const response = await runSearch(nextQuery);

    if (response) {
      toast.success(`Найдено изображений: ${response.totalHits.toLocaleString('ru-RU')}`);
    }
  };

  return (
    <main className="app-shell">
      <header className="hero" aria-labelledby="app-title">
        <p className="eyebrow">Pixabay MVP</p>
        <h1 id="app-title">Поиск изображений</h1>
        <p className="intro-text">
          Введите запрос на русском языке и получите подборку фотографий из Pixabay.
        </p>
        <SearchForm isLoading={isLoading} onSearch={handleSearch} />
      </header>

      <section className="results-summary" aria-live="polite">
        {status === 'success' && (
          <p>
            {query}: найдено {totalHits.toLocaleString('ru-RU')}, показано{' '}
            {images.length.toLocaleString('ru-RU')}
          </p>
        )}
        <a href="https://pixabay.com/" target="_blank" rel="noreferrer">
          Изображения предоставлены Pixabay
        </a>
      </section>

      {isLoading && <Loader label="Ищем изображения" />}

      {status === 'error' && (
        <MessageState title="Не удалось выполнить поиск" text={errorMessage} />
      )}

      {isEmpty && (
        <MessageState
          title="Ничего не найдено"
          text="Попробуйте изменить запрос или использовать более общее слово."
        />
      )}

      {images.length > 0 && (
        <>
          <ImageGrid images={images} sentinelRef={sentinelRef} />
          {isLoadingMore && <Loader label="Загружаем еще" />}
          {!hasMore && (
            <p className="end-message">Все доступные изображения загружены.</p>
          )}
        </>
      )}
    </main>
  );
}

export default App;
