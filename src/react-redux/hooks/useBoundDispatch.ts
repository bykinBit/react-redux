import { useContext } from "react";
import ReactReduxContext from "../ReactReduxContext";
import { bindActionCreators } from "../../redux";

function useBoundDispatch(actionCreators: any) {
    const context = useContext(ReactReduxContext);
    if (!context) {
        throw new Error('Component must be wrapped in a <Provider>');
    }
    const { store } = context;
    const { dispatch } = store;
    return bindActionCreators(actionCreators, dispatch);
}
export default useBoundDispatch;