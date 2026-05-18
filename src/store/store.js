import { legacy_createStore as createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { productReducer } from './reducers/productReducer';
import { categoryReducer } from './reducers/categoryReducer';

const rootReducer = combineReducers({
  product: productReducer,
  category: categoryReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));