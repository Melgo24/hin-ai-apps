import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { markGateUnlocked, sha256Hex } from './components/PasswordGate';

describe('Doodle QR App', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    markGateUnlocked(false);
  });

  it('requires PIN before showing app when locked and rejects wrong PIN', () => {
    localStorage.clear();
    sessionStorage.clear();
    render(<App />);
    expect(screen.getByLabelText('PIN 碼')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('PIN 碼'), { target: { value: '000000' } });
    fireEvent.click(screen.getByRole('button', { name: /解鎖進入/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/密碼不正確/);
    // Verify pure-JS SHA-256 against standard NIST test vector ("abc")
    expect(sha256Hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('renders title, default link, verified status, and switches themes & styles', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /doodle qr/i })).toBeInTheDocument();
    expect(screen.getByDisplayValue('https://example.com')).toBeInTheDocument();
    expect(screen.getByText(/It scans/i)).toBeInTheDocument();

    // Switch ink to Blue
    fireEvent.click(screen.getByLabelText('Blue'));
    expect(document.documentElement.style.getPropertyValue('--desk')).toBe('#a9d3ff');
    expect(document.documentElement.style.getPropertyValue('--ink')).toBe('#1c3aa9');

    // Switch style to icons
    fireEvent.click(screen.getByLabelText(/icons/i));
    expect(document.body.getAttribute('data-look')).toBe('icons');
  });

  it('shows empty oops state and disables exports when link is cleared', () => {
    render(<App />);
    fireEvent.click(screen.getByLabelText('Clear link'));
    expect(screen.getByText(/No code yet/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /PNG/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /SVG/i })).toBeDisabled();
  });

  it('opens the Custom Doodles modal for drawing and uploading', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /自訂圖案/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /手畫板/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /上傳圖片/i })).toBeInTheDocument();
  });
});
