import { combineReducers } from "@reduxjs/toolkit";
import profileReducer from "./profileSlice";
import authReducer from "./authSlice";
import cartReducer from "./cartSlice";

const rootReducer = combineReducers({
  profile: profileReducer,
  auth: authReducer,
  cart: cartReducer,
});

export default rootReducer;
