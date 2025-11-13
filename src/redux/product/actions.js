import axios from "axios";

export function getProductsDataSuccessActionCreator(param) {
  return { type: "GETPRODUCTSDATASUCCESS", payload: param };
}
export function getProductsDataLoadingActionCreator() {
  return { type: "GETPRODUCTSDATALOADING" };
}

export function getProductsDataErrorActionCreator(error) {
  return { type: "GETPRODUCTSDATAERROR", error: error };
}

export function fetchProductsData() {
  return function (dispatch) {
    dispatch(getProductsDataLoadingActionCreator());
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => dispatch(getProductsDataSuccessActionCreator(res.data)))
      .catch((e) => dispatch(getProductsDataErrorActionCreator(e)));
  };
}
