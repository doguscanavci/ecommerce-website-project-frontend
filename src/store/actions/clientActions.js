import { login, verifyToken as verifyTokenService } from '../../api/authService';
import { getRoles as getRolesService } from '../../api/roleService';
import api from '../../api/axiosInstance';

// ======================== BASIC SET ACTIONS ======================== //
export const setUser = (user) => ({ type: 'SET_USER', payload: user });
export const setRoles = (roles) => ({ type: 'SET_ROLES', payload: roles });
export const setTheme = (theme) => ({ type: 'SET_THEME', payload: theme });
export const setLanguage = (language) => ({ type: 'SET_LANGUAGE', payload: language });
export const setAddressList = (addressList) => ({ type: 'SET_ADDRESS_LIST', payload: addressList });
export const setCreditCards = (creditCards) => ({ type: 'SET_CREDIT_CARDS', payload: creditCards });

// ======================== THUNK: FETCH ROLES ONLY IF NOT ALREADY FETCHED ======================== //
export const fetchRoles = () => async (dispatch, getState) => {
  const { client } = getState();
  if (client.roles.length > 0) return;

  try {
    const data = await getRolesService();
    dispatch(setRoles(data));
  } catch (err) {
    console.error('Failed to fetch roles:', err);
  }
};

// ======================== THUNK: LOGIN USER ======================== //
export const loginUser = (email, password, rememberMe) => async (dispatch) => {
  const data = await login(email, password);
  const { token, name, email: userEmail, role_id } = data;

  // Save user to store
  const user = { name, email: userEmail, role_id, token };
  dispatch(setUser(user));

  // Set token on axios instance for future requests
  api.defaults.headers.common['Authorization'] = token;

  // Save token to localStorage if remember me is checked
  if (rememberMe) {
    localStorage.setItem('token', token);
  }

  return user;
};

// ======================== THUNK: VERIFY TOKEN ON APP START (AUTO-LOGIN) ======================== //
export const verifyToken = () => async (dispatch) => {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    api.defaults.headers.common['Authorization'] = token;
    const userData = await verifyTokenService();
    const newToken = userData.token || token;
    dispatch(setUser({ ...userData, token: newToken }));
    api.defaults.headers.common['Authorization'] = newToken;
    localStorage.setItem('token', newToken);
  } catch (err) {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  }
};

// ======================== THUNK: LOGOUT USER ======================== //
export const logoutUser = () => (dispatch) => {
  dispatch(setUser({}));
  localStorage.removeItem('token');
  delete api.defaults.headers.common['Authorization'];
};
