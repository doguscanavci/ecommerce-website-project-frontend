import { getCategories } from '../../api/categoryService';
import { getProducts, getProductById } from '../../api/productService';
import type { Category, Product, ProductQueryParams } from '../../types/api';
import type { FetchState } from '../../types/store';
import type { AppThunk } from '../store';
import { logError } from '../../utils/logError';

// ======================== BASIC SET ACTIONS ======================== //
export const setCategories = (categories: Category[]) => ({ type: 'SET_CATEGORIES' as const, payload: categories });
export const setCategoriesFetchState = (fetchState: FetchState) => ({ type: 'SET_CATEGORIES_FETCH_STATE' as const, payload: fetchState });
export const setProductList = (productList: Product[]) => ({ type: 'SET_PRODUCT_LIST' as const, payload: productList });
export const setTotal = (total: number) => ({ type: 'SET_TOTAL' as const, payload: total });
export const setFetchState = (fetchState: FetchState) => ({ type: 'SET_FETCH_STATE' as const, payload: fetchState });
export const setLimit = (limit: number) => ({ type: 'SET_LIMIT' as const, payload: limit });
export const setOffset = (offset: number) => ({ type: 'SET_OFFSET' as const, payload: offset });
export const setFilter = (filter: string) => ({ type: 'SET_FILTER' as const, payload: filter });

// ======================== PRODUCT DETAIL STATE MANAGEMENT ======================== //
export const setCurrentProduct = (product: Product) => ({ type: 'SET_CURRENT_PRODUCT' as const, payload: product });
export const setDetailFetchState = (fetchState: FetchState) => ({ type: 'SET_DETAIL_FETCH_STATE' as const, payload: fetchState });

/** Bu dosyadaki tüm düz action'ların birleşimi (union) */
export type ProductAction =
  | ReturnType<typeof setCategories>
  | ReturnType<typeof setCategoriesFetchState>
  | ReturnType<typeof setProductList>
  | ReturnType<typeof setTotal>
  | ReturnType<typeof setFetchState>
  | ReturnType<typeof setLimit>
  | ReturnType<typeof setOffset>
  | ReturnType<typeof setFilter>
  | ReturnType<typeof setCurrentProduct>
  | ReturnType<typeof setDetailFetchState>;

// ======================== THUNK: FETCH CATEGORIES ======================== //
export const fetchCategories = (): AppThunk<Promise<void>> => async (dispatch, getState) => {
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
    logError('Failed to fetch categories', error);
  }
};

// ======================== THUNK: FETCH PRODUCTS WITH QUERY PARAMETERS ======================== //
export const fetchProducts = (queryParams: ProductQueryParams = {}): AppThunk<Promise<void>> => async (dispatch) => {
  dispatch(setFetchState('FETCHING'));
  try {
    const data = await getProducts(queryParams);
    // Backend her zaman { products, total } döndürüyor (ProductListResponse)
    dispatch(setProductList(data.products));
    dispatch(setTotal(data.total));
    dispatch(setFetchState('FETCHED'));
  } catch (error) {
    dispatch(setFetchState('FAILED'));
    logError('Failed to fetch products', error);
  }
};

// ======================== THUNK: FETCH SINGLE PRODUCT DETAIL BY ID ======================== //
// productId: URL'den (useParams) string olarak geliyor
export const fetchProductDetail = (productId: number | string): AppThunk<Promise<void>> => async (dispatch) => {
  dispatch(setDetailFetchState('FETCHING'));
  try {
    const data = await getProductById(productId);
    dispatch(setCurrentProduct(data));
    dispatch(setDetailFetchState('FETCHED'));
  } catch (error) {
    dispatch(setDetailFetchState('FAILED'));
    logError(`Failed to fetch product detail for ID ${productId}`, error);
  }
};
