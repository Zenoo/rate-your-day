import { render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(() => {
  window.history.replaceState(null, '', '/rate-your-day/');
});

test('renders the Rate your day landing page under the GitHub Pages base', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Rate your day' })).toBeTruthy();
});

test('routes a directly opened page under the GitHub Pages base', () => {
  window.history.replaceState(null, '', '/rate-your-day/about');
  render(<App />);
  expect(screen.getByRole('button', { name: 'Open the gallery' })).toBeTruthy();
});
