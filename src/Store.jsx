import { configureStore } from "@reduxjs/toolkit";

import UsersReducer from "./UserActions"; 
import AuthAcconteReducer from "./AuthAccunte";
import AdminReducer from "./AdminAction"; 
export const store = configureStore({
reducer:{
  AuthAcconte:AuthAcconteReducer,
  user:UsersReducer,
  admin:AdminReducer
}})