import {createStore} from "redux";
import { combineReducers } from "redux";
import itemReducer from "./itemReducer";

const rootReducer=combineReducers({
    item:itemReducer,
});

const store=createStore(rootReducer);

export default store;