import { useState } from 'react';

const SALT = 'doodle-qr:v1:';
// Salted SHA-256 digest only — plaintext PIN is never stored in the public repository.
const EXPECTED_HASH = '61358e1847daca99790b03b5522412f9baa8fb28283d52a57744121887d97ef4';
const UNLOCK_KEY = 'doodle-qr:unlocked:v1';

/**
 * Compact synchronous pure-JS SHA-256 (FIPS 180-4) so PIN verification works
 * identically on HTTPS, localhost, file://, and test environments.
 */
export function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const W = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) W[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
      const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return Array.from(H)
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

export function verifyPin(pin: string): boolean {
  return sha256Hex(`${SALT}${pin.trim()}`) === EXPECTED_HASH;
}

export function isGateUnlocked(): boolean {
  try {
    return (
      localStorage.getItem(UNLOCK_KEY) === EXPECTED_HASH ||
      sessionStorage.getItem(UNLOCK_KEY) === EXPECTED_HASH
    );
  } catch {
    return false;
  }
}

export function markGateUnlocked(rememberDevice: boolean): void {
  try {
    if (rememberDevice) {
      localStorage.setItem(UNLOCK_KEY, EXPECTED_HASH);
    } else {
      sessionStorage.setItem(UNLOCK_KEY, EXPECTED_HASH);
    }
  } catch {
    // ignore storage errors
  }
}

interface PasswordGateProps {
  onUnlocked: () => void;
}

export function PasswordGate({ onUnlocked }: PasswordGateProps) {
  const [pin, setPin] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPin(pin)) {
      markGateUnlocked(remember);
      setError('');
      onUnlocked();
    } else {
      setError('密碼不正確，請再試一次。');
    }
  };

  return (
    <main className="gate-screen">
      <form className="gate-card" onSubmit={handleSubmit}>
        <div className="gate-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="10" y="21" width="28" height="20" rx="5" />
            <path d="M16 21 V15 C16 10.5 19.6 7 24 7 C28.4 7 32 10.5 32 15 V21" />
            <circle cx="24" cy="31" r="2.5" fill="currentColor" />
          </svg>
        </div>
        <h1 className="gate-title">doodle qr</h1>
        <p className="gate-sub">私人後備工具，請輸入 PIN 碼解鎖使用。</p>

        <input
          className="gate-input"
          type="password"
          inputMode="numeric"
          autoFocus
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            if (error) setError('');
          }}
          placeholder="輸入 PIN 碼"
          aria-label="PIN 碼"
        />

        <label className="gate-remember">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <span>記住此裝置（下次免再輸入）</span>
        </label>

        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}

        <button className="shuffle-btn gate-submit" type="submit" disabled={!pin.trim()}>
          解鎖進入
        </button>
      </form>
    </main>
  );
}
