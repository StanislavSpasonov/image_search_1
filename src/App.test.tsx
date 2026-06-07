import { render, screen } from '@testing-library/react';

import App from './App';

describe('App', () => {
  it('renders the MVP project shell', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /pixabay image search/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('MVP')).toBeInTheDocument();
  });
});
