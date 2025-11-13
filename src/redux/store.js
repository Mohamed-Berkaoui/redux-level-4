import { combineReducers, createStore,applyMiddleware } from "redux";
import cartReducer from "./cart/reducer";
import productReducer from "./product/reducer";
import logger from "redux-logger";
import {thunk} from 'redux-thunk'

const reducer=combineReducers({cart:cartReducer,product:productReducer})

const reduxStore=createStore(reducer,applyMiddleware(logger,thunk))

export default reduxStore