import api from '../../api/axiosInstance';

// ======================== BASIC SET ACTIONS ======================== //
export const setCategories = (categories) => ({ type: 'SET_CATEGORIES', payload: categories });
export const setProductList = (productList) => ({ type: 'SET_PRODUCT_LIST', payload: productList });
export const setTotal = (total) => ({ type: 'SET_TOTAL', payload: total });
export const setFetchState = (fetchState) => ({ type: 'SET_FETCH_STATE', payload: fetchState });
export const setLimit = (limit) => ({ type: 'SET_LIMIT', payload: limit });
export const setOffset = (offset) => ({ type: 'SET_OFFSET', payload: offset });
export const setFilter = (filter) => ({ type: 'SET_FILTER', payload: filter });

// ======================== PRODUCT DETAIL STATE MANAGEMENT ======================== //
export const setCurrentProduct = (product) => ({ type: 'SET_CURRENT_PRODUCT', payload: product });
export const setDetailFetchState = (fetchState) => ({ type: 'SET_DETAIL_FETCH_STATE', payload: fetchState });

// ======================== THUNK: FETCH CATEGORIES ======================== //
export const fetchCategories = () => async (dispatch) => {
  try {
    const response = await api.get('/categories');
    dispatch(setCategories(response.data));
  } catch (error) {
    console.error('Failed to fetch categories:', error);
  }
};

// ======================== THUNK: FETCH PRODUCTS WITH QUERY PARAMETERS ======================== //
export const fetchProducts = (queryParams = {}) => async (dispatch) => {
  dispatch(setFetchState('FETCHING'));
  try {
    // Build query string from params
    const params = new URLSearchParams();

    if (queryParams.category) params.append('category', queryParams.category);
    if (queryParams.sort) params.append('sort', queryParams.sort);
    if (queryParams.filter) params.append('filter', queryParams.filter);
    if (queryParams.limit) params.append('limit', queryParams.limit);
    if (queryParams.offset) params.append('offset', queryParams.offset);

    const queryString = params.toString();
    const url = queryString ? `/products?${queryString}` : '/products';

    const response = await api.get(url);
    dispatch(setProductList(response.data.products || response.data));
    dispatch(setTotal(response.data.total || response.data.length));
    dispatch(setFetchState('FETCHED'));
  } catch (error) {
    dispatch(setFetchState('FAILED'));
    console.error('Failed to fetch products:', error);
  }
};

// ======================== THUNK: FETCH SINGLE PRODUCT DETAIL BY ID ======================== //
export const fetchProductDetail = (productId) => async (dispatch) => {
  dispatch(setDetailFetchState('FETCHING'));
  try {
    const response = await api.get(`/products/${productId}`);
    
    dispatch(setCurrentProduct(response.data));
    dispatch(setDetailFetchState('FETCHED'));
  } catch (error) {
    dispatch(setDetailFetchState('FAILED'));
    console.error(`Failed to fetch product detail for ID ${productId}:`, error);
  }
};