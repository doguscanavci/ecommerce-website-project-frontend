import { describe, it, expect, beforeEach } from 'vitest';
import { clearToken, readToken, writeToken } from './tokenStorage';

describe('tokenStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('writeToken("local") writes only to localStorage', () => {
    writeToken('abc', 'local');

    expect(localStorage.getItem('token')).toBe('abc');
    expect(sessionStorage.getItem('token')).toBeNull();
  });

  it('writeToken("session") writes only to sessionStorage', () => {
    writeToken('abc', 'session');

    expect(sessionStorage.getItem('token')).toBe('abc');
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('readToken prefers sessionStorage over localStorage', () => {
    localStorage.setItem('token', 'from-local');
    sessionStorage.setItem('token', 'from-session');

    expect(readToken()).toEqual({ token: 'from-session', persistence: 'session' });
  });

  it('readToken falls back to localStorage', () => {
    localStorage.setItem('token', 'from-local');

    expect(readToken()).toEqual({ token: 'from-local', persistence: 'local' });
  });

  it('readToken returns null when both storages are empty', () => {
    expect(readToken()).toBeNull();
  });

  it('clearToken removes the token from both storages', () => {
    localStorage.setItem('token', 'a');
    sessionStorage.setItem('token', 'b');

    clearToken();

    expect(localStorage.getItem('token')).toBeNull();
    expect(sessionStorage.getItem('token')).toBeNull();
  });
});
