import { render, screen } from '@testing-library/react';

import App from './App';

describe('App', () => {
  it('renders the image search shell', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /поиск изображений/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('searchbox', { name: /поиск изображений/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /найти/i }),
    ).toBeInTheDocument();
  });
});
