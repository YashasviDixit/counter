import { configureStore, combineReducers } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import userReducer from "../features/table/table";

import storageModule from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

const storage = storageModule.default || storageModule;

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["counter","users"],
  
};

const rootReducer = combineReducers({
  counter: counterReducer,
  users: userReducer,
});

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);  

// function isHyderated(){
//   return isAction.type
// }

export const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);



// Step 1-> create store using configureStore and add reducer to it
// Step 2-> in main.jsx, wrap your App component in <Provider>
// Step3-> create reducer functions using createSlice with a string name, an initial value and a reducer function
// Step4-> export the reducer functions and import it in component 
// Use dispatch() to update state.
// Use useSelector() to read state.