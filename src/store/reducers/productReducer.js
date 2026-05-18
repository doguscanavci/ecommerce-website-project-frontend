const initialState = {
  productList: [],
  total: 0,
  fetchState: "NOT_FETCHED",
  error: null
};

export const productReducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_FETCH_STATE":
      return { ...state, fetchState: action.payload };
    case "SET_PRODUCTS":
      return { 
        ...state, 
        productList: action.payload.products || action.payload,
        total: action.payload.total || action.payload.length,
        fetchState: "FETCHED" 
      };
    default:
      return state;
  }
};