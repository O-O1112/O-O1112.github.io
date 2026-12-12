import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from '../src/App';

describe('O-O1112 Drafting Portal', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
  });

  it('auto-detects Chinese browser locale and toggles cleanly to English', () => {
    Object.defineProperty(navigator, 'languages', {
      configurable: true,
      value: ['zh-TW', 'en-US'],
    });
    render(<App />);
    expect(screen.getByText(/從語言虛擬機到桌面微工具/)).toBeInTheDocument();

    const langBtn = screen.getByTitle('Switch to English');
    fireEvent.click(langBtn);
    expect(screen.getByText(/From bytecode VMs to tiny desktop tools/)).toBeInTheDocument();
  });

  it('switches between Paper and Blueprint monochrome themes', () => {
    render(<App />);
    expect(document.documentElement.getAttribute('data-drafting-theme')).toBe('paper');

    const themeBtn = screen.getByLabelText('Toggle Paper / Blueprint monochrome theme');
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-drafting-theme')).toBe('blueprint');
  });

  it('opens CommandPalette via Ctrl+K and filters ecosystem projects', () => {
    render(<App />);
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'kumo' } });
    expect(screen.getAllByText('kumo').length).toBeGreaterThan(0);
  });
});
