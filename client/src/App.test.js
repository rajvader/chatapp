import { render, screen } from '@testing-library/react';
import App from './App';

test('renders join screen on mount', () => {
  render(<App />);
  expect(screen.getByText(/ChatApp/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter your username/i)).toBeInTheDocument();
});
