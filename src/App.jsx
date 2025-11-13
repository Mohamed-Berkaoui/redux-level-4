import { Route, Routes } from "react-router";
import "./App.css";
import Navigator from "./components/Navigator";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  fetchProductsData,
} from "./redux/product/actions";

function App() {
  const dispatch = useDispatch();
useEffect(function(){
    dispatch(fetchProductsData())
})

  return (
    <>
      <Navigator />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
