import { Search } from 'lucide-react';
import { type FormEvent, useState } from 'react';

interface SearchFormProps {
  isLoading: boolean;
  onSearch: (query: string) => Promise<unknown>;
}

export function SearchForm({ isLoading, onSearch }: SearchFormProps) {
  const [value, setValue] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSearch(value);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="image-query">
        Поиск изображений
      </label>
      <input
        id="image-query"
        name="query"
        type="search"
        maxLength={100}
        placeholder="Например: Берлин, море, кот"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" disabled={isLoading}>
        <Search aria-hidden="true" size={18} />
        <span>{isLoading ? 'Ищем' : 'Найти'}</span>
      </button>
    </form>
  );
}
