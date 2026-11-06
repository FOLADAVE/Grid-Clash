import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the game mode menu on first load', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /grid clash/i })).toBeInTheDocument();
  expect(screen.getByText(/choose your game/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /player vs player/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /player vs computer/i })).toBeInTheDocument();
});