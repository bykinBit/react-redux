import { useContext } from "react";
import ReactReduxContext from "../ReactReduxContext";

function useDispatch() {
    const context = useContext(ReactReduxContext);
    if (!context) {
        throw new Error('Component must be wrapped in a <Provider>');
    }
    const { store } = context;
    const { dispatch } = store;
    return dispatch;
}
export default useDispatch;