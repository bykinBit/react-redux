import { useContext, useLayoutEffect, useReducer, useRef } from "react";
import ReactReduxContext from "../ReactReduxContext";

function shallowEqual(objA: any, objB: any): boolean {
    if (Object.is(objA, objB)) {
        return true;
    }

    if (typeof objA !== 'object' || objA === null ||
        typeof objB !== 'object' || objB === null) {
        return false;
    }

    const keysA = Object.keys(objA);
    const keysB = Object.keys(objB);

    if (keysA.length !== keysB.length) {
        return false;
    }

    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(objB, key) ||
            !Object.is(objA[key], objB[key])) {
            return false;
        }
    }

    return true;
}

function useSelector(selector: any, equalityFn: any = shallowEqual) {
    const context = useContext(ReactReduxContext);
    if (!context) {
        throw new Error('Component must be wrapped in a <Provider>');
    }
    const { store } = context;
    const { getState, subscribe } = store;
    const prevState = useRef(null);
    const state = getState();
    let selectedState = selector(state);
    const [_, forceUpdate] = useReducer(x => x + 1, 0);
    useLayoutEffect(() => {
        return subscribe(() => {
            const state = getState();
            let selectedState = selector(state);
            if (!equalityFn(prevState.current, selectedState)) {
                prevState.current = selectedState;
                forceUpdate();
            }
        });
    }, []);
    return selectedState;
}
export default useSelector;