import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the MindVault home page', () => {
  render(<App />);
  expect(screen.getByText('MindVault')).toBeInTheDocument();
});
