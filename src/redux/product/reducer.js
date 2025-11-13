function productReducer(
  state = { data: [], loading: false, error: null },
  action
) {
  switch (action.type) {
    case "GETPRODUCTSDATALOADING":
      return { ...state, loading: true };

    case "GETPRODUCTSDATASUCCESS":
      return { ...state, loading: false, data: action.payload };

    case "GETPRODUCTSDATAERROR":
      return { ...state, loading: false, error: action.error };
  }
  return state;
}

export default productReducer;
