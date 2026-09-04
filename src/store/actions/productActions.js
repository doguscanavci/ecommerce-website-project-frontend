import { getCategories } from '../../api/categoryService';
import { getProducts, getProductById } from '../../api/productService';

// ======================== BASIC SET ACTIONS ======================== //
export const setCategories = (categories) => ({ type: 'SET_CATEGORIES', payload: categories });
export const setCategoriesFetchState = (fetchState) => ({ type: 'SET_CATEGORIES_FETCH_STATE', payload: fetchState });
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
export const fetchCategories = () => async (dispatch, getState) => {
  const { categoriesFetchState } = getState().product;
  // Already loading or already loaded -> don't fire a duplicate request
  if (categoriesFetchState === 'FETCHING' || categoriesFetchState === 'FETCHED') {
    return;
  }

  dispatch(setCategoriesFetchState('FETCHING'));
  try {
    const data = await getCategories();
    dispatch(setCategories(data));
    dispatch(setCategoriesFetchState('FETCHED'));
  } catch (error) {
    dispatch(setCategoriesFetchState('FAILED'));
    console.error('Failed to fetch categories:', error);
  }
};

// ======================== THUNK: FETCH PRODUCTS WITH QUERY PARAMETERS ======================== //
export const fetchProducts = (queryParams = {}) => async (dispatch) => {
  dispatch(setFetchState('FETCHING'));
  try {
    const data = await getProducts(queryParams);
    dispatch(setProductList(data.products || data));
    dispatch(setTotal(data.total || data.length));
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
    const data = await getProductById(productId);
    dispatch(setCurrentProduct(data));
    dispatch(setDetailFetchState('FETCHED'));
  } catch (error) {
    dispatch(setDetailFetchState('FAILED'));
    console.error(`Failed to fetch product detail for ID ${productId}:`, error);
  }
};