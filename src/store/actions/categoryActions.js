import axios from 'axios';

const BASE_URL = 'https://workintech-fe-ecommerce.onrender.com';

export const fetchCategories = () => async (dispatch) => {
  try {
    const response = await axios.get(`${BASE_URL}/categories`);
    dispatch({ type: 'SET_CATEGORIES', payload: response.data });
  } catch (error) {
    console.error('Kategoriler alınamadı:', error);
  }
};