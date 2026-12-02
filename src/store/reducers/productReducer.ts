import type { Category, Product } from '../../types/api';
import type { FetchState } from '../../types/store';
import type { ProductAction } from '../actions/productActions';

export interface ProductState {
  categories: Category[];
  categoriesFetchState: FetchState;
  productList: Product[];
  total: number;
  limit: number;
  offset: number;
  filter: string;
  fetchState: FetchState;
  currentProduct: Product | null; // detay sayfası açılmadan önce null
  detailFetchState: FetchState;
}

const initialState: ProductState = {
  categories: [],
  categoriesFetchState: 'NOT_FETCHED',
  productList: [],
  total: 0,
  limit: 25,
  offset: 0,
  filter: '',
  fetchState: 'NOT_FETCHED',
  currentProduct: null,
  detailFetchState: 'NOT_FETCHED',
};

export const productReducer = (state: ProductState = initialState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload };
    case 'SET_CATEGORIES_FETCH_STATE':
      return { ...state, categoriesFetchState: action.payload };
    case 'SET_PRODUCT_LIST':
      return { ...state, productList: action.payload };
    case 'SET_TOTAL':
      return { ...state, total: action.payload };
    case 'SET_FETCH_STATE':
      return { ...state, fetchState: action.payload };
    case 'SET_LIMIT':
      return { ...state, limit: action.payload };
    case 'SET_OFFSET':
      return { ...state, offset: action.payload };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_CURRENT_PRODUCT':
      return { ...state, currentProduct: action.payload };
    case 'SET_DETAIL_FETCH_STATE':
      return { ...state, detailFetchState: action.payload };
    default:
      return state;
  }
};
