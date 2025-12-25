import { applyMiddleware, createStore } from "../redux";
import delay from "./middlewares/delay";
import logger from "./middlewares/logger";
import combineReducer from "./reducers";
// const store = createStore(combineReducer);
// const store = applyMiddleware(logger)(createStore)(combineReducer);
// const store = createStore(combineReducer, applyMiddleware(logger));
const store = createStore(combineReducer, applyMiddleware(delay));
export default store;
