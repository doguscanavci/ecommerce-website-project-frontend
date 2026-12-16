import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AxiosError, AxiosHeaders } from 'axios';
import type { AxiosResponse } from 'axios';
import { verifyToken } from './clientActions';
import { verifyToken as verifyTokenService } from '../../api/authService';
import api from '../../api/axiosInstance';
import type { RootState } from '../store';

// Only the network call is mocked; the real axios instance is used so its default headers can be checked
vi.mock('../../api/authService', () => ({
  login: vi.fn(),
  verifyToken: vi.fn(),
}));

const mockedVerify = vi.mocked(verifyTokenService);

const httpError = (status: number) =>
  new AxiosError(`Request failed with status code ${status}`, 'ERR_BAD_RESPONSE', undefined, undefined, {
    status,
    statusText: '',
    headers: {},
    config: { headers: new AxiosHeaders() },
    data: {},
  } as AxiosResponse);

const runVerify = async () => {
  const dispatch = vi.fn();
  await verifyToken()(dispatch, () => ({}) as RootState, undefined);
  return dispatch.mock.calls.map(([action]) => action);
};

describe('verifyToken', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    delete api.defaults.headers.common['Authorization'];
    mockedVerify.mockReset();
  });

  it('on success sets a Bearer header, stores the new raw token and dispatches SET_USER then SET_AUTH_CHECKED', async () => {
    sessionStorage.setItem('token', 'old-token');
    let headerDuringRequest: unknown;
    mockedVerify.mockImplementation(async () => {
      headerDuringRequest = api.defaults.headers.common['Authorization'];
      return { token: 'new-token', name: 'Ada', email: 'ada@example.com', role_id: 3 };
    });

    const actions = await runVerify();

    expect(headerDuringRequest).toBe('Bearer old-token');
    expect(api.defaults.headers.common['Authorization']).toBe('Bearer new-token');
    expect(sessionStorage.getItem('token')).toBe('new-token');
    expect(localStorage.getItem('token')).toBeNull();
    expect(actions).toEqual([
      { type: 'SET_USER', payload: { token: 'new-token', name: 'Ada', email: 'ada@example.com', role_id: 3 } },
      { type: 'SET_AUTH_CHECKED' },
    ]);
  });

  it('on 401 removes the token from both storages and the header', async () => {
    localStorage.setItem('token', 'expired');
    sessionStorage.setItem('token', 'expired');
    mockedVerify.mockRejectedValue(httpError(401));

    const actions = await runVerify();

    expect(localStorage.getItem('token')).toBeNull();
    expect(sessionStorage.getItem('token')).toBeNull();
    expect(api.defaults.headers.common['Authorization']).toBeUndefined();
    expect(actions).toEqual([{ type: 'SET_AUTH_CHECKED' }]);
  });

  it.each([
    ['a network error', new AxiosError('Network Error', 'ERR_NETWORK')],
    ['a 503 response', httpError(503)],
  ])('on %s keeps the stored token but removes the header and does not set the user', async (_label, error) => {
    localStorage.setItem('token', 'still-valid');
    mockedVerify.mockRejectedValue(error);

    const actions = await runVerify();

    expect(localStorage.getItem('token')).toBe('still-valid');
    expect(api.defaults.headers.common['Authorization']).toBeUndefined();
    expect(actions).toEqual([{ type: 'SET_AUTH_CHECKED' }]);
  });

  it('without a stored token only dispatches SET_AUTH_CHECKED and makes no request', async () => {
    const actions = await runVerify();

    expect(mockedVerify).not.toHaveBeenCalled();
    expect(api.defaults.headers.common['Authorization']).toBeUndefined();
    expect(actions).toEqual([{ type: 'SET_AUTH_CHECKED' }]);
  });
});
