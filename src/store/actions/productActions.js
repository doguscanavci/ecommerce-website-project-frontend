import axios from 'axios';

const BASE_URL = 'https://workintech-fe-ecommerce.onrender.com';

export const fetchProducts = (limit = 12, offset = 0) => async (dispatch) => {
  dispatch({ type: 'SET_FETCH_STATE', payload: 'FETCHING' });
  try {
    const response = await axios.get(`${BASE_URL}/products?limit=${limit}&offset=${offset}`);
    dispatch({ type: 'SET_PRODUCTS', payload: response.data });
  } catch (error) {
    dispatch({ type: 'SET_FETCH_STATE', payload: 'ERROR' });
    console.error('Ürünler alınamadı:', error);
  }
};